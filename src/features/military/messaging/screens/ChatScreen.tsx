// src/features/military/messaging/screens/ChatScreen.tsx

import React, { useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useChat } from '../hooks/useChat';
import { useConversations } from '../hooks/useConversations';
import { MessageBubble } from '../components/MessageBubble';
import { TypingIndicator } from '../components/TypingIndicator';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { MessageInput } from '../components/MessageInput';
import { useToast } from '@/shared/hooks/useToast';
import { colors } from '@/shared/theme/colors';

import type { Message } from '../types/messaging.types';

export default function ChatScreen() {
  const { conversationId } =
    useLocalSearchParams<{ conversationId: string }>();

  const router = useRouter();
  const toast = useToast();
  const flatListRef = useRef<FlatList<Message>>(null);
  const insets = useSafeAreaInsets();

  const { conversations } = useConversations();

  const conversation = conversations.find(
    (c) => c.id === conversationId
  );

  const {
    messages,
    newMessage,
    isTyping,
    setNewMessage,
    handleSend,
  } = useChat(conversationId);

  const participantName =
    conversation?.participant.name || 'Chat';

  const isOnline =
    conversation?.participant.isOnline || false;

  const initials = participantName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const renderItem = ({ item }: { item: Message }) => (
    <MessageBubble
      message={item}
      isOwn={item.senderId === 'user'}
      onFilePress={() => toast.info('Opening file...')}
    />
  );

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

            {isOnline && <View style={styles.onlineDot} />}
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
          onPress={() =>
            toast.info('Calling coming soon')
          }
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
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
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
      <View
        style={[
          styles.inputWrapper,
          {
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ]}
      >
        <MessageInput
          value={newMessage}
          onChangeText={setNewMessage}
          onSend={handleSend}
          onAttach={() =>
            toast.info('Attachments coming soon')
          }
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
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

  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },

  inputWrapper: {
    backgroundColor: colors.background || '#F5F5F0',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
});