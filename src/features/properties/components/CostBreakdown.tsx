import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

interface CostBreakdownProps {
  rent: number;
  securityDeposit: number;
  petDeposit: number;
  bahRate?: number;
}

export function CostBreakdown({
  rent,
  securityDeposit,
  petDeposit,
  bahRate,
}: CostBreakdownProps) {
  const total = rent + securityDeposit + petDeposit;
  const bahCovers = bahRate ? bahRate >= rent : false;

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString()}`;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Cost Breakdown</Text>

      <View style={styles.rows}>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Rent</Text>
          <Text style={styles.rowValue}>{formatCurrency(rent)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Security Deposit</Text>
          <Text style={styles.rowValue}>{formatCurrency(securityDeposit)}</Text>
        </View>
        {petDeposit > 0 && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Pet Deposit</Text>
            <Text style={styles.rowValue}>{formatCurrency(petDeposit)}</Text>
          </View>
        )}
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total Move-in</Text>
        <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
      </View>

      {bahRate && (
        <View style={styles.bahNote}>
          <Ionicons
            name={bahCovers ? 'checkmark-circle' : 'alert-circle'}
            size={16}
            color={bahCovers ? (colors.success || '#22C55E') : '#F59E0B'}
          />
          <Text style={[styles.bahText, bahCovers && styles.bahTextSuccess]}>
            Your BAH {bahCovers ? 'covers' : 'partially covers'} this property
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  rows: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  totalLabel: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  bahNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  bahText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#F59E0B',
  },
  bahTextSuccess: {
    color: colors.success || '#22C55E',
  },
});