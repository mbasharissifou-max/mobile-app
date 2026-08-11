// src/features/military/pcs/components/TaskBadges.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PCSTask, TaskPriority, TaskStatus } from '../types/pcs.types';

const PRIORITY_STYLE: Record<TaskPriority, { bg: string; border: string; text: string; dot: string }> = {
  High:   { bg: '#FEF2F2', border: '#FFC9C9', text: '#C10007', dot: '#FB2C36' },
  Medium: { bg: '#FFFBEB', border: '#FEE685', text: '#BB4D00', dot: '#F59E0B' },
  Low:    { bg: '#F0FDF4', border: '#A7F3D0', text: '#00A63E', dot: '#16A34A' },
};

const STATUS_STYLE: Record<TaskStatus, { bg: string; border: string; text: string }> = {
  Pending:     { bg: '#FFFBEB', border: '#FEE685', text: '#BB4D00' },
  'In Progress': { bg: '#EFF6FF', border: '#BFDBFE', text: '#1D4ED8' },
  Completed:   { bg: '#F0FDF4', border: '#A7F3D0', text: '#15803D' },
};

interface Props {
  task: PCSTask;
}

export default function TaskBadges({ task }: Props) {
  const p = PRIORITY_STYLE[task.priority];
  const s = STATUS_STYLE[task.status];

  return (
    <View style={styles.row}>
      {/* Category chip */}
      <View style={styles.categoryChip}>
        <Ionicons name="pricetag-outline" size={12} color="#1E3A5F" />
        <Text style={styles.categoryText}>{task.category}</Text>
      </View>

      {/* Priority badge */}
      <View style={[styles.badge, { backgroundColor: p.bg, borderColor: p.border }]}>
        <View style={[styles.dot, { backgroundColor: p.dot }]} />
        <Text style={[styles.badgeText, { color: p.text }]}>{task.priority}</Text>
      </View>

      {/* Status badge */}
      <View style={[styles.badge, { backgroundColor: s.bg, borderColor: s.border }]}>
        <Text style={[styles.badgeText, { color: s.text }]}>{task.status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 2,
    backgroundColor: 'rgba(30,58,95,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(30,58,95,0.15)',
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E3A5F',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: 999,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
