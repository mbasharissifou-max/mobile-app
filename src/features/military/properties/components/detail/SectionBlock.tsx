// src/features/military/properties/components/detail/SectionBlock.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SectionBlockProps {
  label: string;
  /** Wrap children in the standard glass card. Default: true */
  withCard?: boolean;
  /** Remove internal padding from the card (e.g. feature rows touch edges) */
  noPadding?: boolean;
  children: React.ReactNode;
}

export function SectionBlock({
  label,
  withCard = true,
  noPadding = false,
  children,
}: SectionBlockProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.cardMargin}>
        {withCard ? (
          <View style={[styles.glassCard, noPadding && styles.noPadding]}>
            {children}
          </View>
        ) : (
          children
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingTop: 20,
  },
  label: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#99A1AF',
  },
  cardMargin: {
    paddingTop: 12,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  noPadding: {
    padding: 0,
    overflow: 'hidden',
  },
});