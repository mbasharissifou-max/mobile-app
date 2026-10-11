import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { colors } from '@/shared/theme/colors';
import { useToast } from '@/shared/hooks/useToast';
import type { PickedAsset } from '../hooks/useChatSession';
import { formatDuration } from '../utils/format';

interface Props {
  value: string;
  onChangeText: (t: string) => void;
  onSend: () => void;
  onAttachment: (asset: PickedAsset, kind: 'image' | 'audio' | 'file') => void;
}

/** Records a voice note. Mounted only while recording; starts immediately. */
function VoiceRecorderBar({
  onCancel,
  onDone,
}: {
  onCancel: () => void;
  onDone: (asset: PickedAsset) => void;
}) {
  const toast = useToast();
  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const state = useAudioRecorderState(recorder, 250);
  const active = useRef(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const perm = await requestRecordingPermissionsAsync();
        if (!perm.granted) {
          toast.error('Microphone blocked', 'Allow microphone access to send voice messages.');
          onCancel();
          return;
        }
        await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
        await recorder.prepareToRecordAsync();
        if (!alive) return;
        recorder.record();
        active.current = true;
      } catch {
        toast.error('Could not start recording', 'Please try again.');
        onCancel();
      }
    })();
    return () => {
      alive = false;
      if (active.current) {
        active.current = false;
        recorder.stop().catch(() => undefined);
      }
      setAudioModeAsync({ allowsRecording: false }).catch(() => undefined);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = useCallback(
    async (send: boolean) => {
      if (!active.current) {
        onCancel();
        return;
      }
      const seconds = (recorder.getStatus().durationMillis ?? 0) / 1000;
      active.current = false;
      try {
        await recorder.stop();
      } catch {
        /* ignore */
      }
      const uri = recorder.uri;
      if (!send || !uri || seconds < 1) {
        if (send && seconds < 1) toast.info('Hold on', 'Voice message is too short.');
        onCancel();
        return;
      }
      onDone({ uri, name: `voice-${Date.now()}.m4a`, durationSec: seconds });
    },
    [recorder, onCancel, onDone, toast],
  );

  const level = Math.max(0, Math.min(1, ((state.metering ?? -60) + 60) / 60));

  return (
    <View style={styles.inputBar}>
      <Pressable onPress={() => finish(false)} hitSlop={8} style={styles.iconButton}>
        <Ionicons name="trash-outline" size={22} color="#E5484D" />
      </Pressable>
      <View style={styles.recordInfo}>
        <View style={[styles.recDot, { opacity: 0.5 + level * 0.5, transform: [{ scale: 0.9 + level * 0.5 }] }]} />
        <Text style={styles.recTime}>{formatDuration((state.durationMillis ?? 0) / 1000)}</Text>
        <Text style={styles.recHint}>Recording…</Text>
      </View>
      <Pressable onPress={() => finish(true)} hitSlop={8} style={[styles.sendButton, styles.sendButtonActive]}>
        <Ionicons name="send" size={18} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

export default function MessengerInput({ value, onChangeText, onSend, onAttachment }: Props) {
  const toast = useToast();
  const [sheet, setSheet] = useState(false);
  const [recording, setRecording] = useState(false);
  const canSend = value.trim().length > 0;

  const pickCamera = async () => {
    setSheet(false);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return toast.error('Camera blocked', 'Allow camera access to take photos.');
    const res = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (res.canceled || !res.assets?.length) return;
    const a = res.assets[0];
    onAttachment({ uri: a.uri, name: a.fileName ?? `photo-${Date.now()}.jpg`, size: a.fileSize }, 'image');
  };

  const pickGallery = async () => {
    setSheet(false);
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (res.canceled || !res.assets?.length) return;
    const a = res.assets[0];
    onAttachment({ uri: a.uri, name: a.fileName ?? `photo-${Date.now()}.jpg`, size: a.fileSize }, 'image');
  };

  const pickDocument = async () => {
    setSheet(false);
    const res = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true, multiple: false });
    if (res.canceled || !res.assets?.length) return;
    const a = res.assets[0];
    onAttachment({ uri: a.uri, name: a.name, size: a.size ?? undefined }, 'file');
  };

  if (recording) {
    return (
      <View style={styles.container}>
        <VoiceRecorderBar
          onCancel={() => setRecording(false)}
          onDone={(asset) => {
            setRecording(false);
            onAttachment(asset, 'audio');
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputBar}>
        <Pressable onPress={() => setSheet(true)} hitSlop={8} style={styles.iconButton}>
          <Ionicons name="add-circle-outline" size={26} color={colors.primary} />
        </Pressable>

        <TextInput
          style={styles.input}
          placeholder="Message…"
          placeholderTextColor={colors.textSecondary}
          value={value}
          onChangeText={onChangeText}
          multiline
          maxLength={2000}
        />

        {canSend ? (
          <Pressable onPress={onSend} hitSlop={8} style={[styles.sendButton, styles.sendButtonActive]}>
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </Pressable>
        ) : (
          <Pressable onPress={() => setRecording(true)} hitSlop={8} style={styles.sendButton}>
            <Ionicons name="mic" size={20} color={colors.primary} />
          </Pressable>
        )}
      </View>

      <Modal visible={sheet} transparent animationType="fade" onRequestClose={() => setSheet(false)}>
        <Pressable style={styles.backdrop} onPress={() => setSheet(false)}>
          <View style={styles.sheet}>
            <SheetItem icon="camera-outline" label="Camera" onPress={pickCamera} />
            <SheetItem icon="image-outline" label="Photo library" onPress={pickGallery} />
            <SheetItem icon="document-text-outline" label="Document" onPress={pickDocument} />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

function SheetItem({ icon, label, onPress }: { icon: any; label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.sheetItem} onPress={onPress}>
      <View style={styles.sheetIcon}>
        <Ionicons name={icon} size={22} color={colors.primary} />
      </View>
      <Text style={styles.sheetLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 12, paddingBottom: 8, paddingTop: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.12)',
    borderRadius: 24,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  iconButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    maxHeight: 110,
    paddingVertical: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginBottom: 2,
    backgroundColor: 'rgba(0,0,0,0.06)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: { backgroundColor: colors.primary },
  recordInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, height: 40 },
  recDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#E5484D' },
  recTime: { fontSize: 15, color: colors.textPrimary, fontFamily: 'Inter_600SemiBold' },
  recHint: { fontSize: 13, color: colors.textSecondary, fontFamily: 'Inter_400Regular' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  sheetItem: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  sheetIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(22,59,115,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetLabel: { fontSize: 16, color: colors.textPrimary, fontFamily: 'Inter_500Medium' },
});
