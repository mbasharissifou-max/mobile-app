// src/features/military/properties/components/detail/MonthlyCostSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import type { PropertyCostBreakdown } from '../../types/property.types';

interface MonthlyCostSectionProps {
  costBreakdown: PropertyCostBreakdown;
  baseRentDisplay: string; // e.g. "$1,850/mo"
}

function CostRow({
  icon,
  label,
  amount,
  included,
  isLast,
}: {
  icon: string;
  label: string;
  amount: number;
  included?: boolean;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.row, !isLast && styles.rowBorder]}>
      <View style={styles.rowLeft}>
        <Ionicons name={icon as any} size={16} color="#275DAD" />
        <Text style={styles.rowLabel}>{label}</Text>
        {included && (
          <View style={styles.includedBadge}>
            <Text style={styles.includedText}>Included</Text>
          </View>
        )}
      </View>
      <Text style={[styles.rowAmount, included && styles.rowAmountFree]}>
        {included ? '$0' : `$${amount}`}
      </Text>
    </View>
  );
}

export function MonthlyCostSection({
  costBreakdown,
  baseRentDisplay,
}: MonthlyCostSectionProps) {
  return (
    <SectionBlock label="Monthly Cost Breakdown" noPadding>
      {/* Base rent */}
      <View style={[styles.row, styles.rowBorder]}>
        <View style={styles.rowLeft}>
          <Ionicons name="home-outline" size={16} color="#275DAD" />
          <Text style={styles.rowLabel}>Base Rent</Text>
        </View>
        <Text style={styles.rowAmount}>${costBreakdown.baseRent.toLocaleString()}</Text>
      </View>

      {/* Line items */}
      {costBreakdown.lineItems.map((item, index) => (
        <CostRow
          key={item.label}
          icon={item.icon}
          label={item.label}
          amount={item.amount}
          included={item.included}
          isLast={index === costBreakdown.lineItems.length - 1}
        />
      ))}

      {/* Total row */}
      <View style={styles.totalContainer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Estimated Total</Text>
          <Text style={styles.totalAmount}>
            ${costBreakdown.estimatedTotal.toLocaleString()}/mo
          </Text>
        </View>
      </View>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#6A7282',
  },
  includedBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    backgroundColor: '#DCFCE7',
    borderRadius: 999,
  },
  includedText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
    lineHeight: 14,
    color: '#008236',
  },
  rowAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#1E2939',
  },
  rowAmountFree: {
    color: '#00A63E',
  },

  /* Total */
  totalContainer: {
    borderTopWidth: 2,
    borderTopColor: 'rgba(22, 59, 115, 0.1)',
    marginHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    marginTop: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontFamily: 'Inter_900Black',
    fontSize: 14,
    lineHeight: 20,
    color: '#101828',
  },
  totalAmount: {
    fontFamily: 'Inter_900Black',
    fontSize: 18,
    lineHeight: 28,
    color: '#163B73',
  },
});
