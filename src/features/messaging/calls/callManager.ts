// src/features/messaging/calls/callManager.ts
//
// Voice calls over the internet (WebRTC). Signalling goes through the same
// Socket.IO connection as chat (see MessagingGateway call:* events).
// Module-level singleton so any screen can start a call and the root overlay
// (CallOverlay) can render it without a provider.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PermissionsAndroid, Platform, Vibration } from 'react-native';
import { useSyncExternalStore } from 'react';
import {
  mediaDevices,
  RTCIceCandidate,
  RTCPeerConnection,
  RTCSessionDescription,
} from 'react-native-webrtc';
import {
  emitAck,
  emitMessaging,
  onMessagingEvent,
  type IncomingCallPayload,
} from '../hooks/useMessagingSocket';

export type CallPhase = 'idle' | 'outgoing' | 'incoming' | 'connecting' | 'active' | 'ended';

export interface CallPeer {
  id: string;
  name: string;
  avatar?: string;
}

export interface CallState {
  phase: CallPhase;
  callId?: string;
  conversationId?: string;
  peer?: CallPeer;
  muted: boolean;
  startedAt?: number;
  notice?: string;
}

let state: CallState = { phase: 'idle', muted: false };
const listeners = new Set<() => void>();

function setState(patch: Partial<CallState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
export function useCallState(): CallState {
  return useSyncExternalStore(subscribe, () => state);
}

// ── WebRTC plumbing ─────────────────────────────────────────────────────────
let pc: any = null;
let localStream: any = null;
let remoteDescSet = false;
let pendingCandidates: any[] = [];
let endedTimer: ReturnType<typeof setTimeout> | null = null;

function iceServers() {
  const servers: any[] = [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
  ];
  // Optional TURN relay (needed on some mobile networks): set in .env
  //   EXPO_PUBLIC_TURN_URL=turn:your.server:3478,turns:your.server:5349
  //   EXPO_PUBLIC_TURN_USERNAME=...  EXPO_PUBLIC_TURN_CREDENTIAL=...
  const turn = process.env.EXPO_PUBLIC_TURN_URL;
  if (turn) {
    servers.push({
      urls: turn.split(',').map((s: string) => s.trim()),
      username: process.env.EXPO_PUBLIC_TURN_USERNAME,
      credential: process.env.EXPO_PUBLIC_TURN_CREDENTIAL,
    });
  }
  return servers;
}

async function ensureMicPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    const res = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO);
    return res === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
}

function sendSignal(data: unknown) {
  if (!state.callId) return;
  emitMessaging('call:signal', { callId: state.callId, data });
}

async function createPeer() {
  localStream = await mediaDevices.getUserMedia({ audio: true, video: false });
  pc = new RTCPeerConnection({ iceServers: iceServers() });
  remoteDescSet = false;
  pendingCandidates = [];

  localStream.getTracks().forEach((t: any) => pc.addTrack(t, localStream));

  pc.addEventListener('icecandidate', (e: any) => {
    if (e.candidate) sendSignal({ type: 'candidate', candidate: e.candidate });
  });
  pc.addEventListener('connectionstatechange', () => {
    const s = pc?.connectionState;
    if (s === 'connected') {
      Vibration.cancel();
      setState({ phase: 'active', startedAt: state.startedAt ?? Date.now() });
    } else if (s === 'failed') {
      endCall();
    }
  });
}

async function flushCandidates() {
  remoteDescSet = true;
  for (const c of pendingCandidates) {
    try {
      await pc?.addIceCandidate(new RTCIceCandidate(c));
    } catch {
      /* ignore stale candidates */
    }
  }
  pendingCandidates = [];
}

function teardown() {
  Vibration.cancel();
  try {
    localStream?.getTracks().forEach((t: any) => t.stop());
  } catch {
    /* ignore */
  }
  try {
    pc?.close();
  } catch {
    /* ignore */
  }
  pc = null;
  localStream = null;
  remoteDescSet = false;
  pendingCandidates = [];
}

function finish(notice?: string) {
  teardown();
  if (endedTimer) clearTimeout(endedTimer);
  if (!notice) {
    setState({ phase: 'idle', callId: undefined, conversationId: undefined, peer: undefined, muted: false, startedAt: undefined, notice: undefined });
    return;
  }
  setState({ phase: 'ended', notice });
  endedTimer = setTimeout(() => {
    setState({ phase: 'idle', callId: undefined, conversationId: undefined, peer: undefined, muted: false, startedAt: undefined, notice: undefined });
  }, 1800);
}

// ── public API ────────────────────────────────────────────────────────────────
export async function startCall(conversationId: string, peer: CallPeer) {
  if (state.phase !== 'idle') return;
  if (!(await ensureMicPermission())) {
    setState({ phase: 'ended', notice: 'Microphone permission is required for calls', peer, conversationId });
    endedTimer = setTimeout(() => finish(), 1800);
    return;
  }
  setState({ phase: 'outgoing', conversationId, peer, muted: false, callId: undefined, notice: undefined });
  try {
    const res = await emitAck<{ ok: boolean; callId?: string; reason?: string }>('call:invite', {
      conversationId,
    });
    if (!res?.ok || !res.callId) {
      const reasons: Record<string, string> = {
        busy: 'User is busy',
        'already-in-call': 'You are already in a call',
        unsupported: 'Calls are for 1-to-1 chats',
      };
      finish(reasons[res?.reason ?? ''] ?? 'Could not start the call');
      return;
    }
    setState({ callId: res.callId });
  } catch {
    finish('Could not reach the server');
  }
}

export async function acceptCall() {
  if (state.phase !== 'incoming' || !state.callId) return;
  Vibration.cancel();
  if (!(await ensureMicPermission())) {
    declineCall();
    return;
  }
  setState({ phase: 'connecting' });
  try {
    await createPeer();
    await emitAck('call:accept', { callId: state.callId });
  } catch {
    emitMessaging('call:end', { callId: state.callId });
    finish('Could not connect the call');
  }
}

export function declineCall() {
  if (state.callId) emitMessaging('call:decline', { callId: state.callId });
  finish();
}

export function endCall() {
  if (state.callId) emitMessaging('call:end', { callId: state.callId });
  finish();
}

export function toggleMute() {
  const muted = !state.muted;
  localStream?.getAudioTracks().forEach((t: any) => {
    t.enabled = !muted;
  });
  setState({ muted });
}

// ── socket events (registered once) ───────────────────────────────────────────
async function onAccepted(ev: { callId: string }) {
  if (ev.callId !== state.callId || state.phase !== 'outgoing') return;
  setState({ phase: 'connecting' });
  try {
    await createPeer();
    const offer = await pc.createOffer({ offerToReceiveAudio: true });
    await pc.setLocalDescription(offer);
    sendSignal({ type: 'offer', sdp: pc.localDescription });
  } catch {
    endCall();
  }
}

async function onSignal(ev: { callId: string; data: any }) {
  if (ev.callId !== state.callId || !ev.data) return;
  const d = ev.data;
  try {
    if (d.type === 'offer') {
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(d.sdp));
      await flushCandidates();
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      sendSignal({ type: 'answer', sdp: pc.localDescription });
    } else if (d.type === 'answer') {
      if (!pc) return;
      await pc.setRemoteDescription(new RTCSessionDescription(d.sdp));
      await flushCandidates();
    } else if (d.type === 'candidate') {
      if (pc && remoteDescSet) {
        await pc.addIceCandidate(new RTCIceCandidate(d.candidate));
      } else {
        pendingCandidates.push(d.candidate);
      }
    }
  } catch {
    /* a bad signal must never crash the app */
  }
}

function onIncoming(ev: IncomingCallPayload) {
  if (state.phase !== 'idle') return;
  setState({
    phase: 'incoming',
    callId: ev.callId,
    conversationId: ev.conversationId,
    peer: ev.caller
      ? { id: ev.caller.id, name: ev.caller.name, avatar: ev.caller.avatarUrl ?? ev.caller.avatar ?? undefined }
      : { id: '', name: 'Unknown' },
    muted: false,
    notice: undefined,
  });
  Vibration.vibrate([0, 800, 900], true);
}

function onEnded(ev: { callId: string; reason: string; durationSec: number }) {
  if (ev.callId !== state.callId) return;
  const notices: Record<string, string> = {
    declined: 'Call declined',
    missed: 'No answer',
    busy: 'User is busy',
    cancelled: 'Call cancelled',
    failed: 'Call dropped',
    ended: 'Call ended',
  };
  finish(notices[ev.reason] ?? 'Call ended');
}

/** Call once after login. Returns a cleanup function (use on logout). */
export function initCallManager(): () => void {
  const offs = [
    onMessagingEvent('call:incoming', onIncoming),
    onMessagingEvent('call:accepted', onAccepted),
    onMessagingEvent('call:signal', onSignal),
    onMessagingEvent('call:ended', onEnded),
  ];
  return () => {
    offs.forEach((o) => o());
    if (state.phase !== 'idle') finish();
  };
}
