import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { acceptCall, declineCall, endCall, toggleMute, useCallState } from './callManager';
import { formatDuration, initialsOf } from '../utils/format';

/** Full-screen voice-call UI. Mount once in the root layout. */
export default function CallOverlay() {
  const call = useCallState();
  const [, tick] = useState(0);

  useEffect(() => {
    if (call.phase !== 'active') return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [call.phase]);

  if (call.phase === 'idle') return null;

  const name = call.peer?.name ?? 'Unknown';
  const status =
    call.phase === 'incoming'
      ? 'Incoming voice call…'
      : call.phase === 'outgoing'
        ? 'Calling…'
        : call.phase === 'connecting'
          ? 'Connecting…'
          : call.phase === 'active'
            ? formatDuration((Date.now() - (call.startedAt ?? Date.now())) / 1000)
            : (call.notice ?? 'Call ended');

  return (
    <Modal visible animationType="slide" statusBarTranslucent onRequestClose={() => undefined}>
      <View style={styles.container}>
        <View style={styles.top}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initialsOf(name)}</Text>
          </View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.status}>{status}</Text>
        </View>

        {call.phase === 'incoming' ? (
          <View style={styles.actionsRow}>
            <RoundButton color="#E5484D" icon="call" label="Decline" rotate onPress={declineCall} />
            <RoundButton color="#22C55E" icon="call" label="Accept" onPress={acceptCall} />
          </View>
        ) : call.phase === 'ended' ? null : (
          <View style={styles.actionsRow}>
            {(call.phase === 'active' || call.phase === 'connecting') && (
              <RoundButton
                color={call.muted ? '#FFFFFF' : 'rgba(255,255,255,0.18)'}
                iconColor={call.muted ? '#0D1B2E' : '#FFFFFF'}
                icon={call.muted ? 'mic-off' : 'mic'}
                label={call.muted ? 'Unmute' : 'Mute'}
                onPress={toggleMute}
              />
            )}
            <RoundButton color="#E5484D" icon="call" label="End" rotate onPress={endCall} />
          </View>
        )}
      </View>
    </Modal>
  );
}

function RoundButton({
  color,
  icon,
  label,
  onPress,
  rotate,
  iconColor = '#FFFFFF',
}: {
  color: string;
  icon: any;
  label: string;
  onPress: () => void;
  rotate?: boolean;
  iconColor?: string;
}) {
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <Pressable onPress={onPress} style={[styles.round, { backgroundColor: color }]}>
        <Ionicons
          name={icon}
          size={28}
          color={iconColor}
          style={rotate ? { transform: [{ rotate: '135deg' }] } : undefined}
        />
      </Pressable>
      <Text style={styles.roundLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2E', justifyContent: 'space-between', paddingVertical: 90 },
  top: { alignItems: 'center', gap: 12 },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: '#275DAD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { fontSize: 40, color: '#FFFFFF', fontFamily: 'Inter_600SemiBold' },
  name: { fontSize: 26, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },
  status: { fontSize: 15, color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter_500Medium' },
  actionsRow: { flexDirection: 'row', justifyContent: 'center', gap: 56 },
  round: { width: 68, height: 68, borderRadius: 34, alignItems: 'center', justifyContent: 'center' },
  roundLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'Inter_500Medium' },
});
