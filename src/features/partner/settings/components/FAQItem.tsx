import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { FAQItem as FAQItemType } from '../types/settings.types';

interface FAQItemProps {
  item: FAQItemType;
  isOpen: boolean;
  onToggle: () => void;
}

export function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  return (
    <Pressable style={styles.container} onPress={onToggle}>
      <View style={styles.questionRow}>
        <Text style={styles.question}>{item.question}</Text>
        <Ionicons
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={colors.textSecondary}
        />
      </View>
      {isOpen && (
        <Text style={styles.answer}>{item.answer}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 14,
    padding: 14,
    gap: 8,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  question: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    lineHeight: 20,
  },
  answer: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    lineHeight: 20,
    marginTop: 4,
  },
});
