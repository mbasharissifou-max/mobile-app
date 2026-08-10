// src/features/military/ai/screens/AIScreen.tsx
import React, { useRef } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useAIChat } from '../hooks/useAIChat';
import { ChatBubble } from '../components/ChatBubble';
import { SuggestedPrompts } from '../components/SuggestedPrompts';
import { AITypingIndicator } from '../components/AITypingIndicator';
import { AIInput } from '../components/AIInput';
import { SUGGESTED_PROMPTS } from '../constants/aiData';
import { colors } from '@/shared/theme/colors';
import type { ChatMessage } from '../types/ai.types';

export default function AIScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const {
    messages,
    inputText,
    isTyping,
    isEmpty,
    setInputText,
    handleSend,
    handleSuggestedPrompt,
  } = useAIChat();

  const renderItem = ({ item }: { item: ChatMessage }) => (
    <ChatBubble message={item} />
  );

  const renderFooter = () => {
    if (!isTyping) return null;
    return <AITypingIndicator />;
  };

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <View style={styles.headerTitleRow}>
            <Ionicons name="sparkles" size={18} color={colors.accent} />
            <Text style={styles.headerTitle}>AI Assistant</Text>
          </View>
          <Text style={styles.headerSubtitle}>Powered by HouseOps AI</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Chat Area */}
      {isEmpty && !isTyping ? (
        <View style={styles.emptyContainer}>
          <SuggestedPrompts
            prompts={SUGGESTED_PROMPTS}
            onSelect={handleSuggestedPrompt}
          />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages} // FIX: Removed manual .reverse()
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListFooterComponent={renderFooter}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          inverted
          onContentSizeChange={() => {
            flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
          }}
        />
      )}

      {/* Input */}
      <AIInput
        value={inputText}
        onChangeText={setInputText}
        onSend={handleSend}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#F5F5F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: -40,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
});