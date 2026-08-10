import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useLandlordConversations } from '../hooks/useLandlordConversations';
import ChatRow from '../components/ChatRow';
import MessageFilterChips from '../components/MessageFilterChips';

export default function LandlordMessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { conversations, activeFilter, setActiveFilter, loading } = useLandlordConversations();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <View style={{ paddingTop: insets.top, paddingHorizontal: 20, paddingBottom: 8 }}>
        <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Messages</Text>
      </View>
      <MessageFilterChips activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <FlatList
        data={conversations}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <ChatRow conversation={item} onPress={() => router.push(`/(landlord)/messages/${item.id}` as any)} />
        )}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={{ alignItems: 'center', paddingVertical: 40 }}><Text style={{ color: colors.textSecondary }}>No conversations</Text></View>}
      />
    </ScreenWrapper>
  );
}