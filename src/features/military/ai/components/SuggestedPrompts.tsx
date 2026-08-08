import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import type { SuggestedPrompt } from '../types/ai.types';

interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  onSelect: (text: string) => void;
}

export function SuggestedPrompts({ prompts, onSelect }: SuggestedPromptsProps) {
  return (
    <View style={styles.grid}>
      {prompts.map((prompt) => (
        <Pressable
          key={prompt.id}
          style={styles.card}
          onPress={() => onSelect(prompt.text)}
        >
          <Text style={styles.emoji}>{prompt.emoji}</Text>
          <Text style={styles.text}>{prompt.text}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 20,
  },
  card: {
    width: '47%',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  emoji: {
    fontSize: 24,
  },
  text: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
    lineHeight: 18,
  },
});