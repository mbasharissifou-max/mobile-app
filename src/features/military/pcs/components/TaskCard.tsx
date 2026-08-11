// src/features/military/pcs/components/TaskCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import { PCSTask, TaskPriority } from '../types/pcs.types';

interface Props {
  task: PCSTask;
  onPress: () => void;
}

const PRIORITY_COLORS: Record<TaskPriority, { bg: string; text: string; dot: string }> = {
  High:   { bg: '#FEF2F2', text: '#FB2C36', dot: '#FB2C36' },
  Medium: { bg: '#FFFBEB', text: '#E17100', dot: '#F59E0B' },
  Low:    { bg: '#F0FDF4', text: '#00A63E', dot: '#16A34A' },
};

export default function TaskCard({ task, onPress }: Props) {
  const p = PRIORITY_COLORS[task.priority];

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <View style={[styles.dot, { backgroundColor: p.dot }]} />
        <View style={styles.textBlock}>
          <Text style={styles.name} numberOfLines={1}>{task.name}</Text>
          <Text style={styles.meta}>
            Due {formatDate(task.dueDate)} · {task.category}
          </Text>
        </View>
      </View>
      <View style={[styles.badge, { backgroundColor: p.bg }]}>
        <Text style={[styles.badgeText, { color: p.text }]}>{task.priority}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
    marginRight: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
  },
  textBlock: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
