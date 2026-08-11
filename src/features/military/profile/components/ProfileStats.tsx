import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { ProfileStats as ProfileStatsType } from '../types/profile.types';

interface ProfileStatsProps {
  stats: ProfileStatsType;
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  const items = [
    { value: stats.propertiesSaved, bold: 'Saved', sub: 'Properties' },
    { value: stats.completedMoves, bold: 'Completed', sub: 'Moves' },
    { value: stats.activeChecklist, bold: 'Active', sub: 'Checklist' },
  ];

  return (
    <View style={styles.row}>
      {items.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.bold}>{item.bold}</Text>
          <Text style={styles.sub}>{item.sub}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 0,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  value: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    // Gradient text approximation — use primary blue
    color: '#163B73',
  },
  bold: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
    textAlign: 'center',
  },
  sub: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#6B7A99',
    textAlign: 'center',
  },
});