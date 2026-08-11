// src/features/military/properties/components/detail/PropertyDescriptionSection.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';

interface PropertyDescriptionSectionProps {
  description: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export function PropertyDescriptionSection({
  description,
  isExpanded,
  onToggle,
}: PropertyDescriptionSectionProps) {
  return (
    <SectionBlock label="Description">
      <Text
        style={styles.text}
        numberOfLines={isExpanded ? undefined : 3}
      >
        {description}
      </Text>
      <Pressable onPress={onToggle} style={styles.toggle}>
        <Text style={styles.toggleText}>
          {isExpanded ? 'Show Less' : 'Read More'}
        </Text>
        <Ionicons
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={14}
          color="#163B73"
        />
      </Pressable>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 21,
    color: '#4A5565',
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 8,
    alignSelf: 'flex-start',
  },
  toggleText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },
});