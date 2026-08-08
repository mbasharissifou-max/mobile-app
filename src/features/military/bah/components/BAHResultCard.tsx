import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { BAHResult } from '../types/bah.types';

interface BAHResultCardProps {
  result: BAHResult;
  onFindProperties: () => void;
}

export function BAHResultCard({ result, onFindProperties }: BAHResultCardProps) {
  const formatCurrency = (value: number) =>
    `$${value.toLocaleString()}`;

  return (
    <View style={styles.card}>
      {/* Title */}
      <Text style={styles.label}>Your Estimated BAH</Text>

      {/* Amount */}
      <Text style={styles.amount}>{formatCurrency(result.monthlyRate)}</Text>
      <Text style={styles.perMonth}>/ month</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        {result.rateType} • {result.breakdown.housingRate > 2000 ? 'E-5+' : 'E-1–E-4'} • {result.location}
      </Text>

      <View style={styles.divider} />

      {/* Breakdown */}
      <View style={styles.rows}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Housing Rate</Text>
          <Text style={styles.rowValue}>
            {formatCurrency(result.breakdown.housingRate)}
          </Text>
        </View>
        {result.breakdown.partialBAH > 0 && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Partial BAH</Text>
            <Text style={styles.rowValue}>
              {formatCurrency(result.breakdown.partialBAH)}
            </Text>
          </View>
        )}
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Your Rate</Text>
          <Text style={[styles.rowValue, styles.rowValueBold]}>
            {formatCurrency(result.breakdown.yourRate)}
          </Text>
        </View>
      </View>

      {/* Note */}
      <View style={styles.note}>
        <Ionicons name="information-circle" size={14} color={colors.textSecondary} />
        <Text style={styles.noteText}>
          Rates effective 2024. Verify with your finance office.
        </Text>
      </View>

      {/* CTA */}
      <Pressable style={styles.findButton} onPress={onFindProperties}>
        <Text style={styles.findButtonText}>Find Properties in My Budget</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 24,
    padding: 20,
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  amount: {
    fontSize: 40,
    fontFamily: 'Inter_700Bold',
    color: colors.accent,
  },
  perMonth: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    marginTop: -4,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 4,
  },
  rows: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  rowValue: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
  rowValueBold: {
    fontFamily: 'Inter_700Bold',
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  noteText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    flex: 1,
  },
  findButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  findButtonText: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});