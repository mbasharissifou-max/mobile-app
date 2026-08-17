import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  occupied: number;
  total: number;
}

export default function OccupancyBar({ occupied, total }: Props) {
  const percent = Math.round((occupied / total) * 100);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.percentText}>{percent}% Occupied</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.filled, { width: `${percent}%` }]} />
        <View style={[styles.vacant, { width: `${100 - percent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 6,
  },
  percentText: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7FA3',
  },
  track: {
    height: 14,
    borderRadius: 7,
    flexDirection: 'row',
    overflow: 'hidden',
    backgroundColor: 'rgba(22, 59, 115, 0.082)',
  },
  filled: {
    height: '100%',
    backgroundColor: '#163B73',
    borderRadius: 7,
  },
  vacant: {
    height: '100%',
    backgroundColor: 'transparent',
  },
});