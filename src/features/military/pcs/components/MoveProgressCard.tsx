// src/features/military/pcs/components/MoveProgressCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '@/shared/theme/colors';
import { CurrentMove } from '../types/pcs.types';

interface Props {
  move: CurrentMove;
}

const RADIUS = 48;
const STROKE = 8;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function MoveProgressCard({ move }: Props) {
  const percent = move.totalTasks > 0 ? move.completedTasks / move.totalTasks : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - percent);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Current Move</Text>
      <Text style={styles.route}>
        {move.from} → {move.to}
      </Text>

      <View style={styles.body}>
        {/* Donut chart */}
        <View style={styles.chartWrapper}>
          <Svg width={120} height={120}>
            {/* Track */}
            <Circle
              cx={60}
              cy={60}
              r={RADIUS}
              stroke="#E5E7EB"
              strokeWidth={STROKE}
              fill="none"
            />
            {/* Progress */}
            <Circle
              cx={60}
              cy={60}
              r={RADIUS}
              stroke={colors.primary}
              strokeWidth={STROKE}
              fill="none"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation="-90"
              originX={60}
              originY={60}
            />
          </Svg>
          <View style={styles.chartCenter}>
            <Text style={styles.percentText}>{Math.round(percent * 100)}%</Text>
            <Text style={styles.completeLabel}>Complete</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Tasks Completed</Text>
            <Text style={[styles.statValue, { color: '#16A34A' }]}>
              {move.completedTasks}/{move.totalTasks}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Remaining</Text>
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {move.totalTasks - move.completedTasks} tasks
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Move Date</Text>
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {formatDate(move.moveDate)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 2,
  },
  route: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  chartWrapper: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  percentText: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    lineHeight: 26,
  },
  completeLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  stats: {
    flex: 1,
    gap: 10,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '700',
  },
});
