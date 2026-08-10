// src/features/military/messaging/screens/MessagesListScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useConversations } from '../hooks/useConversations';
import { ChatRow } from '../components/ChatRow';
import { MessageFilterChips } from '../components/MessageFilterChips';
import { colors } from '@/shared/theme/colors';
import { ROUTES } from '@/constants/routes';
import type { Conversation } from '../types/messaging.types';

export default function MessagesListScreen() {
  const router = useRouter();
  const { conversations, activeFilter, totalUnread, handleFilterChange, markAsRead } =
    useConversations();

  const handleConversationPress = (conversationId: string) => {
    markAsRead(conversationId);
    // FIX: Used ROUTES helper and plural 'messages'
    router.push(ROUTES.MILITARY.CHAT(conversationId));
  };

  const renderItem = ({ item }: { item: Conversation }) => (
    <ChatRow
      conversation={item}
      onPress={() => handleConversationPress(item.id)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <Text style={styles.subtitle}>
          {totalUnread > 0
            ? `${totalUnread} unread conversation${totalUnread !== 1 ? 's' : ''}`
            : 'All caught up!'}
        </Text>
      </View>

      {/* Filter Chips */}
      <MessageFilterChips
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Conversation List */}
      {conversations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="chatbubbles-outline"
            title="No messages yet"
            subtitle="Start a conversation from a property listing"
          />
        </View>
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginLeft: 60,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});