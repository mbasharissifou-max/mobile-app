import React from 'react';
import { View, Text, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useLandlordChat } from '../hooks/useLandlordChat';
import MessageBubble from '../components/MessageBubble';
import MessageInput from '../components/MessageInput';
import TypingIndicator from '../components/TypingIndicator';
import { MOCK_CONVERSATIONS } from '../constants/messagingData';

export default function LandlordChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { messages, input, setInput, isTyping, sendMessage } = useLandlordChat(id);
  const conversation = MOCK_CONVERSATIONS.find((c) => c.id === id);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <View style={{ paddingTop: insets.top, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg }}>
        <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700' }}>{conversation?.name || 'Chat'}</Text>
          {conversation?.isOnline && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success }} />
              <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Online</Text>
            </View>
          )}
        </View>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 12 }}
          showsVerticalScrollIndicator={false}
        />
        {isTyping && <TypingIndicator />}
        <MessageInput value={input} onChangeText={setInput} onSend={sendMessage} />
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}