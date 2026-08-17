// src/features/landlord/profile/components/business-profile/BusinessInformationRow.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  icon: string;
  label: string;
  value: string;
}

export function BusinessInformationRow({ icon, label, value }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon as any} size={15} color="#163B73" />
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} numberOfLines={2}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    gap: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 16,
    backgroundColor: 'rgba(22,59,115,0.063)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    minHeight: 37,
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '400',
    color: '#6B7FA3',
  },
  value: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#1A2A3A',
  },
});