import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { usePartnerConversations } from '../hooks/usePartnerConversations';
import ChatRow from '../components/ChatRow';
import ChatRowSkeleton from '../components/ChatRow.skeleton';
import MessageFilterChips from '../components/MessageFilterChips';

export default function PartnerMessagesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { conversations, activeFilter, setActiveFilter, loading } = usePartnerConversations();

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
          <ChatRow 
            conversation={item} 
            onPress={() => router.push(`/(partner)/messages/${item.id}` as any)} 
          />
        )}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<View style={{ alignItems: 'center', paddingVertical: 40 }}><Text style={{ color: colors.textSecondary }}>No conversations</Text></View>}
      />
    </ScreenWrapper>
  );
}