// src/features/partner/messaging/screens/PartnerChatScreen.tsx

import React, { useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

import { usePartnerChat } from '../hooks/usePartnerChat';
import MessageBubble from '../components/MessageBubble';
import MessageInput from '../components/MessageInput';
import TypingIndicator from '../components/TypingIndicator';

import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { useAuth } from '@/shared/context/AuthContext';

import type { ChatMessage } from '../types/messaging.types';

export default function PartnerChatScreen() {
  const { id } =
    useLocalSearchParams<{ id: string }>();

  const router = useRouter();
  const insets = useSafeAreaInsets();

  const flatListRef =
    useRef<FlatList<ChatMessage>>(null);

  const { user: currentUser } = useAuth();
  const { data: conversationList } = useListConversationsQuery();
  const otherParticipant = conversationList
    ?.find((c) => c.id === id)
    ?.participants.find((p) => p.userId !== currentUser?.id);
  const conversation = otherParticipant
    ? {
        participant: {
          name: otherParticipant.user?.name ?? '',
          isOnline: otherParticipant.isOnline,
        },
      }
    : undefined;

  const {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
  } = usePartnerChat(id);

  const participantName =
    conversation?.participant.name || 'Chat';

  const isOnline =
    conversation?.participant.isOnline || false;

  const initials = participantName
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <ScreenWrapper
      keyboardAware
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
          },
        ]}
      >
        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          style={styles.headerBtn}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.textPrimary}
          />
        </Pressable>

        {/* User Info */}
        <View style={styles.headerCenter}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {initials}
              </Text>
            </View>

            {isOnline && (
              <View style={styles.onlineDot} />
            )}
          </View>

          <Text
            style={styles.headerName}
            numberOfLines={1}
          >
            {participantName}
          </Text>
        </View>

        {/* Call Button */}
        <Pressable
          hitSlop={8}
          style={styles.headerBtn}
          onPress={() => {}}
        >
          <Ionicons
            name="call-outline"
            size={22}
            color={colors.textPrimary}
          />
        </Pressable>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({
          item,
        }: {
          item: ChatMessage;
        }) => (
          <MessageBubble message={item} />
        )}
        ListFooterComponent={
          isTyping ? <TypingIndicator /> : null
        }
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        inverted
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => {
          flatListRef.current?.scrollToOffset({
            offset: 0,
            animated: false,
          });
        }}
      />

      {/* Message Input */}
      <View style={styles.inputWrapper}>
        <MessageInput
          value={input}
          onChangeText={setInput}
          onSend={sendMessage}
          onAttach={() => {}}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  // ── Header ──────────────────────────────────────────────────────────────

  header: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 12,
    paddingBottom: 12,

    backgroundColor: '#FFFFFF',

    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },

  headerBtn: {
    width: 40,
    height: 40,

    justifyContent: 'center',
    alignItems: 'center',
  },

  headerCenter: {
    flex: 1,

    alignItems: 'center',

    gap: 4,
  },

  // ── Avatar ──────────────────────────────────────────────────────────────

  avatarRow: {
    position: 'relative',
  },

  avatar: {
    width: 32,
    height: 32,

    borderRadius: 16,

    backgroundColor: colors.primary,

    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 12,

    fontFamily: 'Inter_600SemiBold',

    color: '#FFFFFF',
  },

  onlineDot: {
    position: 'absolute',

    bottom: 0,
    right: 0,

    width: 10,
    height: 10,

    borderRadius: 5,

    backgroundColor: '#22C55E',

    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  headerName: {
    fontSize: 14,

    fontFamily: 'Inter_600SemiBold',

    color: colors.textPrimary,
  },

  // ── Messages ────────────────────────────────────────────────────────────

  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },

  // ── Input ───────────────────────────────────────────────────────────────

  inputWrapper: {},
});