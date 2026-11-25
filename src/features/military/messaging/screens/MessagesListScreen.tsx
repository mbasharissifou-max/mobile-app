// src/features/military/messaging/screens/MessagesListScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useConversations } from '../hooks/useConversations';
import { ChatRow } from '../components/ChatRow';
import { MessageFilterChips } from '../components/MessageFilterChips';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/shared/context/AuthContext';
import type { Conversation } from '../types/messaging.types';

import { useUserSearch } from '@/features/messaging/hooks/useUserSearch';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import UserSearchResultRow from '@/features/messaging/components/UserSearchResultRow';

export default function MessagesListScreen() {
  const router = useRouter();
  const { user } = useAuth();
  // Shared by families and service providers: open the chat inside the caller's own area.
  const chatRoute = (id: string) =>
    user?.role === 'service_provider' ? ROUTES.SERVICE_PROVIDER.CHAT(id) : ROUTES.MILITARY.CHAT(id);
  const insets = useSafeAreaInsets();
  const { conversations, activeFilter, totalUnread, handleFilterChange, markAsRead, refetch } =
    useConversations();
  const { refreshControl } = usePullToRefresh(refetch);

  // Military users can search other users (e.g. landlords) to start a chat.
  // Omit the role filter so every role shows up; pass a role string here instead if
  // you want to scope it (e.g. 'landlord').
  const { query, onQueryChange, results, isSearching } = useUserSearch();
  const [getOrCreateConversation, { isLoading: isStartingChat }] =
    useGetOrCreateConversationMutation();

  const isSearchMode = query.trim().length >= 2;

  const handleConversationPress = (conversationId: string) => {
    markAsRead(conversationId);
    router.push(chatRoute(conversationId) as never);
  };

  const handleUserResultPress = async (userId: string) => {
    if (isStartingChat) return;
    try {
      const conversation = await getOrCreateConversation({
        participantIds: [userId],
      }).unwrap();
      router.push(chatRoute(conversation.id) as never);
    } catch {
      // No-op on failure; user can retry the tap.
    }
  };

  const renderItem = ({ item }: { item: Conversation }) => (
    <ChatRow conversation={item} onPress={() => handleConversationPress(item.id)} />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={styles.content}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <Text style={styles.title}>Messages</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={15} color="#6B7A99" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search people or conversations..."
            placeholderTextColor="#A0AABE"
            value={query}
            onChangeText={onQueryChange}
          />
        </View>

        {isSearchMode ? (
          // ── Search mode: show matching users to start a new chat with ──
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <UserSearchResultRow
                user={item}
                onPress={() => handleUserResultPress(item.id)}
              />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              !isSearching ? (
                <View style={styles.emptyContainer}>
                  <EmptyState
                    icon="person-outline"
                    title="No people found"
                    subtitle="Try a different name"
                  />
                </View>
              ) : null
            }
          />
        ) : (
          <>
            {/* Filter Chips Wrapper - Fixed height to prevent stretching */}
            <View style={styles.chipsWrapper}>
              <MessageFilterChips
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
              />
            </View>

            {/* All Messages Label */}
            <View style={styles.allMessagesLabelContainer}>
              <Text style={styles.allMessagesLabel}>All Messages</Text>
            </View>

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
                refreshControl={refreshControl}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
              />
            )}
          </>
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: '#0D1B2E',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#0D1B2E',
    padding: 0,
  },
  chipsWrapper: {
    height: 44, // Constrained height so it doesn't push other elements down
    marginTop: 12,
    justifyContent: 'center',
  },
  allMessagesLabelContainer: {
    paddingHorizontal: 20,
    marginTop: 4, // Tight margin to close the gap
    marginBottom: 8,
  },
  allMessagesLabel: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#6B7A99',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  listContent: {
    paddingBottom: 120,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
    marginHorizontal: 16,
  },
  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});