import React from 'react';
import { ActivityIndicator, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { colors } from '@/shared/theme/colors';
import type { ChatItem } from '../hooks/useChatSession';
import { formatDuration, formatTime, initialsOf } from '../utils/format';

interface Props {
  item: ChatItem;
  /** the newest message I sent: shows Sent / Delivered / Seen under it */
  showStatus: boolean;
  peerName: string;
  onRetry: (item: ChatItem) => void;
  onOpenImage: (uri: string) => void;
  onCallBack: () => void;
}

const STATUS_LABEL: Record<ChatItem['status'], string> = {
  sending: 'Sending…',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Seen',
  failed: 'Not sent · tap to retry',
};

function AudioBubble({ item }: { item: ChatItem }) {
  const source = item.url ?? item.localUri ?? null;
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);
  const total = status.duration || item.durationSec || 0;
  const progress = total > 0 ? Math.min(1, status.currentTime / total) : 0;
  const mine = item.mine;
  const fg = mine ? '#FFFFFF' : colors.primary;

  React.useEffect(() => {
    if (status.didJustFinish) {
      player.pause();
      player.seekTo(0);
    }
  }, [status.didJustFinish, player]);

  return (
    <View style={styles.audioRow}>
      <Pressable
        hitSlop={8}
        onPress={() => (status.playing ? player.pause() : player.play())}
        style={[styles.audioBtn, { backgroundColor: mine ? 'rgba(255,255,255,0.22)' : 'rgba(22,59,115,0.1)' }]}
      >
        <Ionicons name={status.playing ? 'pause' : 'play'} size={18} color={fg} />
      </Pressable>
      <View style={styles.audioTrack}>
        <View style={[styles.audioBar, { backgroundColor: mine ? 'rgba(255,255,255,0.35)' : 'rgba(22,59,115,0.18)' }]}>
          <View style={{ width: `${progress * 100}%`, height: 4, borderRadius: 2, backgroundColor: fg }} />
        </View>
        <Text style={[styles.audioTime, { color: mine ? 'rgba(255,255,255,0.85)' : colors.textSecondary }]}>
          {formatDuration(status.playing ? status.currentTime : total)}
        </Text>
      </View>
    </View>
  );
}

function BubbleContent({ item, onOpenImage }: { item: ChatItem; onOpenImage: (u: string) => void }) {
  const mine = item.mine;
  const textColor = mine ? '#FFFFFF' : colors.textPrimary;

  if (item.type === 'image') {
    const uri = item.url ?? item.localUri;
    return (
      <Pressable onPress={() => uri && onOpenImage(uri)}>
        {uri ? <Image source={{ uri }} style={styles.image} resizeMode="cover" /> : <View style={styles.image} />}
        {item.status === 'sending' && (
          <View style={styles.imageOverlay}>
            <ActivityIndicator color="#FFFFFF" />
          </View>
        )}
      </Pressable>
    );
  }
  if (item.type === 'audio') return <AudioBubble item={item} />;
  if (item.type === 'file') {
    return (
      <Pressable
        style={styles.fileRow}
        onPress={() => item.url && Linking.openURL(item.url).catch(() => undefined)}
      >
        <View style={[styles.fileIcon, { backgroundColor: mine ? 'rgba(255,255,255,0.22)' : 'rgba(22,59,115,0.1)' }]}>
          <Ionicons name="document-text" size={20} color={mine ? '#FFFFFF' : colors.primary} />
        </View>
        <View style={{ flexShrink: 1 }}>
          <Text style={[styles.fileName, { color: textColor }]} numberOfLines={1}>
            {item.fileName ?? 'File'}
          </Text>
          {!!item.fileSize && (
            <Text style={[styles.fileSize, { color: mine ? 'rgba(255,255,255,0.8)' : colors.textSecondary }]}>
              {item.fileSize}
            </Text>
          )}
        </View>
      </Pressable>
    );
  }
  return <Text style={[styles.text, { color: textColor }]}>{item.content}</Text>;
}

export function ChatBubble({ item, showStatus, peerName, onRetry, onOpenImage, onCallBack }: Props) {
  // Call log: centred pill like Messenger ("Missed voice call", "Voice call · 2:31").
  if (item.type === 'call') {
    const missed = item.callStatus === 'missed' || item.callStatus === 'declined';
    return (
      <Pressable style={styles.callWrap} onPress={onCallBack}>
        <View style={styles.callPill}>
          <Ionicons name={missed ? 'call' : 'call-outline'} size={14} color={missed ? '#E5484D' : colors.textSecondary} />
          <Text style={[styles.callText, missed && { color: '#E5484D' }]}>{item.content}</Text>
          <Text style={styles.callTime}>{formatTime(item.sentAt)}</Text>
        </View>
      </Pressable>
    );
  }

  const mine = item.mine;
  const isMedia = item.type === 'image';
  const bubbleStyle = [
    styles.bubble,
    isMedia && styles.bubbleMedia,
    mine ? styles.bubbleMine : styles.bubbleTheirs,
  ];

  const body = <BubbleContent item={item} onOpenImage={onOpenImage} />;

  return (
    <View style={[styles.row, mine ? styles.rowMine : styles.rowTheirs]}>
      <Pressable
        disabled={item.status !== 'failed'}
        onPress={() => onRetry(item)}
        style={{ maxWidth: '78%' }}
      >
        {mine && !isMedia ? (
          <LinearGradient
            colors={[colors.primary, (colors as any).primaryLight ?? colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={bubbleStyle}
          >
            {body}
          </LinearGradient>
        ) : (
          <View style={bubbleStyle}>{body}</View>
        )}
        <Text style={[styles.time, mine ? { textAlign: 'right' } : null]}>{formatTime(item.sentAt)}</Text>
      </Pressable>

      {mine && (showStatus || item.status === 'failed') && (
        <View style={styles.statusRow}>
          {item.status === 'read' ? (
            <View style={styles.seenAvatar}>
              <Text style={styles.seenInitial}>{initialsOf(peerName).slice(0, 1)}</Text>
            </View>
          ) : (
            <Ionicons
              name={
                item.status === 'sending'
                  ? 'ellipse-outline'
                  : item.status === 'failed'
                    ? 'alert-circle'
                    : item.status === 'delivered'
                      ? 'checkmark-circle'
                      : 'checkmark-circle-outline'
              }
              size={13}
              color={item.status === 'failed' ? '#E5484D' : '#8A94A6'}
            />
          )}
          <Text style={[styles.statusText, item.status === 'failed' && { color: '#E5484D' }]}>
            {STATUS_LABEL[item.status]}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 16, marginBottom: 6 },
  rowMine: { alignItems: 'flex-end' },
  rowTheirs: { alignItems: 'flex-start' },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, overflow: 'hidden' },
  bubbleMedia: { padding: 0 },
  bubbleMine: { borderBottomRightRadius: 4, backgroundColor: colors.primary },
  bubbleTheirs: { borderBottomLeftRadius: 4, backgroundColor: '#F1F3F7' },
  text: { fontSize: 15, lineHeight: 21, fontFamily: 'Inter_400Regular' },
  time: { fontSize: 10, color: '#A0A8B8', marginTop: 3, marginHorizontal: 4, fontFamily: 'Inter_400Regular' },
  image: { width: 220, height: 220, borderRadius: 18, backgroundColor: '#E5E7EB' },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  audioRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 190 },
  audioBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  audioTrack: { flex: 1, gap: 4 },
  audioBar: { height: 4, borderRadius: 2, overflow: 'hidden' },
  audioTime: { fontSize: 11, fontFamily: 'Inter_500Medium' },
  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 180 },
  fileIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  fileName: { fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  fileSize: { fontSize: 11, marginTop: 1, fontFamily: 'Inter_400Regular' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2, marginRight: 4 },
  statusText: { fontSize: 11, color: '#8A94A6', fontFamily: 'Inter_500Medium' },
  seenAvatar: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seenInitial: { fontSize: 8, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },
  callWrap: { alignItems: 'center', marginVertical: 8 },
  callPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F1F3F7',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
  },
  callText: { fontSize: 12, color: colors.textSecondary, fontFamily: 'Inter_500Medium' },
  callTime: { fontSize: 10, color: '#A0A8B8' },
});
