// src/features/messaging/components/MessengerChatScreen.tsx
//
// One chat screen for ALL flows (military, landlord, partner): Messenger-style
// sending states, typing bubble, attachments, voice notes, voice calls.
import React, { useMemo, useState } from 'react';
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';
import { useChatSession, type ChatItem } from '../hooks/useChatSession';
import { useGetConversationQuery } from '../services/messagingApi';
import { ChatBubble } from './ChatBubble';
import { TypingBubble } from './TypingDots';
import MessengerInput from './MessengerInput';
import { startCall, useCallState } from '../calls/callManager';
import { formatDayLabel, initialsOf } from '../utils/format';

const dayKey = (iso: string) => new Date(iso).toDateString();

export default function MessengerChatScreen({ idParam }: { idParam: 'id' | 'conversationId' }) {
  const params = useLocalSearchParams<Record<string, string>>();
  const conversationId = (params[idParam] as string) ?? '';
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const call = useCallState();

  const session = useChatSession(conversationId);
  const { data: conversation } = useGetConversationQuery(conversationId, { skip: !conversationId });
  const peer = conversation?.participants.find((p) => p.userId !== session.me);

  const peerName = peer?.user?.name || (params.name as string) || 'Chat';
  const isOnline = !!peer?.isOnline;
  const [viewerUri, setViewerUri] = useState<string | null>(null);

  const data = useMemo(() => [...session.items].reverse(), [session.items]);
  const lastMineKey = useMemo(() => {
    for (let i = session.items.length - 1; i >= 0; i--) {
      const it = session.items[i];
      if (it.mine && it.type !== 'call') return it.key;
    }
    return null;
  }, [session.items]);

  const onCall = () => {
    if (!peer) return;
    startCall(conversationId, {
      id: peer.userId,
      name: peerName,
      avatar: peer.user?.avatarUrl ?? peer.user?.avatar ?? undefined,
    });
  };

  const renderItem = ({ item, index }: { item: ChatItem; index: number }) => {
    const older = data[index + 1];
    const showDay = !older || dayKey(older.sentAt) !== dayKey(item.sentAt);
    return (
      <View>
        {showDay && <Text style={styles.dayLabel}>{formatDayLabel(item.sentAt)}</Text>}
        <ChatBubble
          item={item}
          showStatus={item.key === lastMineKey}
          peerName={peerName}
          onRetry={session.retry}
          onOpenImage={setViewerUri}
          onCallBack={onCall}
        />
      </View>
    );
  };

  return (
    <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.headerCenter}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initialsOf(peerName)}</Text>
            </View>
            {isOnline && <View style={styles.onlineDot} />}
          </View>
          <Text style={styles.headerName} numberOfLines={1}>
            {peerName}
          </Text>
          <Text style={[styles.headerSub, session.othersTyping && { color: colors.primary }]}>
            {session.othersTyping ? 'typing…' : isOnline ? 'Active now' : ''}
          </Text>
        </View>

        <Pressable
          onPress={onCall}
          disabled={!peer || call.phase !== 'idle'}
          hitSlop={8}
          style={[styles.headerBtn, call.phase !== 'idle' && { opacity: 0.4 }]}
        >
          <Ionicons name="call-outline" size={22} color={colors.primary} />
        </Pressable>
      </View>

      {/* Messages (inverted: index 0 sits at the bottom) */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        ListHeaderComponent={session.othersTyping ? <TypingBubble /> : null}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        inverted
        keyboardShouldPersistTaps="handled"
      />

      <MessengerInput
        value={session.input}
        onChangeText={session.onChangeText}
        onSend={() => session.sendText()}
        onAttachment={session.sendAttachment}
      />

      <Modal visible={!!viewerUri} transparent animationType="fade" onRequestClose={() => setViewerUri(null)}>
        <Pressable style={styles.viewer} onPress={() => setViewerUri(null)}>
          {viewerUri ? <Image source={{ uri: viewerUri }} style={styles.viewerImage} resizeMode="contain" /> : null}
          <View style={[styles.viewerClose, { top: insets.top + 12 }]}>
            <Ionicons name="close" size={26} color="#FFFFFF" />
          </View>
        </Pressable>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  headerBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerCenter: { flex: 1, alignItems: 'center', gap: 2 },
  avatarRow: { position: 'relative' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: 13, color: '#FFFFFF', fontFamily: 'Inter_600SemiBold' },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerName: { fontSize: 15, color: colors.textPrimary, fontFamily: 'Inter_600SemiBold' },
  headerSub: { fontSize: 11, color: colors.textSecondary, fontFamily: 'Inter_400Regular', minHeight: 14 },
  messagesContent: { paddingTop: 8, paddingBottom: 8 },
  dayLabel: {
    alignSelf: 'center',
    fontSize: 11,
    color: '#8A94A6',
    fontFamily: 'Inter_500Medium',
    marginVertical: 10,
  },
  viewer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', justifyContent: 'center' },
  viewerImage: { width: '100%', height: '85%' },
  viewerClose: { position: 'absolute', right: 16 },
});
