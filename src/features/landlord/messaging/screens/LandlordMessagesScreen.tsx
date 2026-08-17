// src/features/landlord/messaging/screens/LandlordMessagesScreen.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useLandlordConversations } from '../hooks/useLandlordConversations';
import ChatRow from '../components/ChatRow';
import MessageFilterChips from '../components/MessageFilterChips';
import { ROUTES } from '@/constants/routes';
import type { Conversation } from '../types/messaging.types';

export default function LandlordMessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { conversations, activeFilter, handleFilterChange, markAsRead } = useLandlordConversations();

  const handleConversationPress = (conversationId: string) => {
    markAsRead(conversationId);
    router.push(ROUTES.LANDLORD.CHAT(conversationId));
  };

  const renderItem = ({ item }: { item: Conversation }) => (
    <ChatRow conversation={item} onPress={() => handleConversationPress(item.id)} />
  );

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#FAFBFC', '#F8FAFC', '#F5F8FC', '#F3F7FC', '#F0F5FC', '#EEF4FC']}
        style={StyleSheet.absoluteFill}
      />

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
          />
        </View>

        {/* Filter Chips */}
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
              subtitle="Conversations with military tenants will appear here"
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.6)',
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
    height: 44,
    marginTop: 12,
    justifyContent: 'center',
  },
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