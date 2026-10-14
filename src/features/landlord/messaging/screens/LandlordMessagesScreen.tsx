// src/features/landlord/messaging/screens/LandlordMessagesScreen.tsx

import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useLandlordConversations } from '../hooks/useLandlordConversations';
import ChatRow from '../components/ChatRow';
import MessageFilterChips from '../components/MessageFilterChips';
import { ROUTES } from '@/constants/routes';
import type { Conversation } from '../types/messaging.types';

import { useUserSearch } from '@/features/messaging/hooks/useUserSearch';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import UserSearchResultRow from '@/features/messaging/components/UserSearchResultRow';

export default function LandlordMessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const {
    conversations,
    activeFilter,
    handleFilterChange,
    markAsRead,
    refetch,
  } = useLandlordConversations();
  const { refreshControl } = usePullToRefresh(refetch);

  // Landlords search military members to start new conversations.
  const { query, onQueryChange, results, isSearching } = useUserSearch('military_family');
  const [getOrCreateConversation, { isLoading: isStartingChat }] =
    useGetOrCreateConversationMutation();

  const isSearchMode = query.trim().length >= 2;

  const handleConversationPress = (conversationId: string) => {
    markAsRead(conversationId);
    router.push(ROUTES.LANDLORD.CHAT(conversationId));
  };

  const handleUserResultPress = async (userId: string) => {
    if (isStartingChat) return;
    try {
      const conversation = await getOrCreateConversation({
        participantIds: [userId],
      }).unwrap();
      router.push(ROUTES.LANDLORD.CHAT(conversation.id));
    } catch {
      // Swallow — conversation creation failing here just means the tap
      // does nothing; the user can retry. Surface via toast if you have one.
    }
  };

  const renderItem = ({ item }: { item: Conversation }) => (
    <ChatRow
      conversation={item}
      onPress={() => handleConversationPress(item.id)}
    />
  );

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <View style={styles.content}>
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              paddingTop: insets.top + 12,
            },
          ]}
        >
          <Text style={styles.title}>Messages</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={15}
            color="#6B7A99"
            style={styles.searchIcon}
          />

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
            {/* Filter Chips */}
            <View style={styles.chipsWrapper}>
              <MessageFilterChips
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
              />
            </View>

            {/* All Messages Label */}
            <View style={styles.allMessagesLabelContainer}>
              <Text style={styles.allMessagesLabel}>
                All Messages
              </Text>
            </View>

            {/* Conversation List */}
            {conversations.length === 0 ? (
              <View style={styles.emptyContainer}>
                <EmptyState
                  icon="chatbubbles-outline"
                  title="No messages yet"
                  subtitle="Conversations with military members will appear here"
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
                ItemSeparatorComponent={() => (
                  <View style={styles.separator} />
                )}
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

  // ── Header ──────────────────────────────────────────────────────────────

  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },

  title: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: '#0D1B2E',
  },

  // ── Search ──────────────────────────────────────────────────────────────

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
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,

    elevation: 2,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,

    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#0D1B2E',

    padding: 0,
    margin: 0,
  },

  // ── Filters ─────────────────────────────────────────────────────────────

  chipsWrapper: {
    height: 44,
    marginTop: 12,

    justifyContent: 'center',
  },

  // ── All Messages ────────────────────────────────────────────────────────

  allMessagesLabelContainer: {
    paddingHorizontal: 20,
    marginTop: 4,
    marginBottom: 8,
  },

  allMessagesLabel: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#6B7A99',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },

  // ── Conversation List ───────────────────────────────────────────────────

  listContent: {
    paddingBottom: 120,
  },

  separator: {
    height: 1,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
    marginHorizontal: 16,
  },

  // ── Empty State ─────────────────────────────────────────────────────────

  emptyContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});