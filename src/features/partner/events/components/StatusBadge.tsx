import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type BadgeLabel = 'Published' | 'Draft' | 'Confirmed' | 'Pending' | 'Cancelled';

// Figma badge colors
const BADGE_STYLES: Record<BadgeLabel, { bg: string; fg: string }> = {
  Published: { bg: '#DCFCE7', fg: '#008236' },
  Draft:     { bg: '#FEF3C6', fg: '#BB4D00' },
  Confirmed: { bg: '#DCFCE7', fg: '#008236' },
  Pending:   { bg: '#FEF3C6', fg: '#BB4D00' },
  Cancelled: { bg: '#FFE2E2', fg: '#E7000B' },
};

export default function StatusBadge({ label }: { label: string }) {
  const s = BADGE_STYLES[label as BadgeLabel] ?? { bg: '#F1F5F9', fg: '#62748E' };

  return (
    <View style={[styles.badge, { backgroundColor: s.bg }]}>
      <Text style={[styles.text, { color: s.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Figma SBadge: padding 2px 8px, border-radius: full
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  // Figma: Inter 700, 10px / 15px
  text: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
  },
});