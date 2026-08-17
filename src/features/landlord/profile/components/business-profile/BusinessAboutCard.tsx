// src/features/landlord/profile/components/business-profile/BusinessAboutCard.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  text: string;
}

export function BusinessAboutCard({ text }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>About</Text>
      <Text style={styles.description}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: '#1A2A3A',
  },
  description: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 23,
    fontWeight: '400',
    color: '#6B7FA3',
  },
});