import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type { BAHResult } from '../types/bah.types';

interface Props {
  result: BAHResult;

  onFindProperties: () => void;
}

export function BAHResultCard({
  result,
  onFindProperties,
}: Props) {
  const formatCurrency = (
    value: number,
  ) => {
    return `$${value.toLocaleString()}`;
  };

  const recommendedRent =
    Math.round(
      result.monthlyRate * 0.8,
    );

  const savings =
    result.monthlyRate -
    recommendedRent;

  const housingRecommendation =
    result.monthlyRate > 2500
      ? '2–3 BR Home'
      : '1–2 BR Home';

  return (
    <View style={styles.card}>
      {/* Decorative circle */}
      <View
        pointerEvents="none"
        style={styles.decorativeCircle}
      />

      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="wallet-outline"
          size={15}
          color="#F4C542"
        />

        <Text style={styles.headerText}>
          BAH Estimate
        </Text>
      </View>

      {/* Estimate */}
      <View style={styles.estimate}>
        <Text style={styles.estimateLabel}>
          Estimated Monthly BAH
        </Text>

        <Text style={styles.amount}>
          {formatCurrency(
            result.monthlyRate,
          )}
        </Text>

        <Text style={styles.monthlyText}>
          Per month, tax-free
        </Text>
      </View>

      {/* BREAKDOWN */}
      <View style={styles.breakdown}>
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Ionicons
              name="home-outline"
              size={13}
              color="#275DAD"
            />

            <Text style={styles.rowLabel}>
              Housing Recommendation
            </Text>
          </View>

          <Text style={styles.rowValue}>
            {housingRecommendation}
          </Text>
        </View>

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Ionicons
              name="cash-outline"
              size={13}
              color="#275DAD"
            />

            <Text style={styles.rowLabel}>
              Recommended Rent Budget
            </Text>
          </View>

          <Text style={styles.rowValue}>
            {formatCurrency(
              recommendedRent,
            )}
            /mo
          </Text>
        </View>

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Ionicons
              name="trending-up-outline"
              size={13}
              color="#22C55E"
            />

            <Text style={styles.rowLabel}>
              Potential Monthly Savings
            </Text>
          </View>

          <Text style={styles.savings}>
            +{formatCurrency(savings)}
          </Text>
        </View>

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Ionicons
              name="business-outline"
              size={13}
              color="#275DAD"
            />

            <Text style={styles.rowLabel}>
              Properties in Budget
            </Text>
          </View>

          <TouchableOpacity
            onPress={onFindProperties}
            activeOpacity={0.7}
          >
            <Text style={styles.link}>
              View 24 nearby →
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',

    marginTop: 16,

    padding: 20,

    borderRadius: 16,

    overflow: 'hidden',

    backgroundColor:
      '#FFFFFF',

    borderWidth: 1,

    borderColor:
      'rgba(255, 255, 255, 0.6)',

    ...Platform.select({
      ios: {
        shadowColor: '#163B73',

        shadowOffset: {
          width: 0,
          height: 4,
        },

        shadowOpacity: 0.08,

        shadowRadius: 24,
      },

      android: {
        elevation: 4,
      },
    }),
  },

  decorativeCircle: {
    position: 'absolute',

    width: 128,

    height: 128,

    borderRadius: 64,

    right: -31,

    top: -31,

    backgroundColor:
      'rgba(244, 197, 66, 0.1)',
  },

  header: {
    height: 21,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,
  },

  headerText: {
    fontSize: 14,

    lineHeight: 21,

    fontFamily: 'Inter_700Bold',

    color: '#163B73',
  },

  estimate: {
    width: '100%',

    paddingTop: 16,

    alignItems: 'center',
  },

  estimateLabel: {
    fontSize: 11,

    lineHeight: 16,

    fontFamily: 'Inter_500Medium',

    color: '#99A1AF',
  },

  amount: {
    marginTop: 4,

    fontSize: 38,

    lineHeight: 38,

    fontFamily: 'Inter_900Black',

    color: '#163B73',

    textAlign: 'center',
  },

  monthlyText: {
    marginTop: 4,

    fontSize: 11,

    lineHeight: 16,

    fontFamily: 'Inter_400Regular',

    color: '#99A1AF',
  },

  breakdown: {
    paddingTop: 20,

    gap: 12,
  },

  row: {
    minHeight: 42,

    width: '100%',

    borderRadius: 20,

    backgroundColor:
      '#FFFFFF',

    paddingHorizontal: 12,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent:
      'space-between',
  },

  rowLeft: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,

    flexShrink: 1,
  },

  rowLabel: {
    fontSize: 12,

    lineHeight: 18,

    fontFamily: 'Inter_400Regular',

    color: '#4A5565',
  },

  rowValue: {
    fontSize: 12,

    lineHeight: 18,

    fontFamily: 'Inter_700Bold',

    color: '#163B73',

    marginLeft: 8,
  },

  savings: {
    fontSize: 12,

    lineHeight: 18,

    fontFamily: 'Inter_700Bold',

    color: '#00A63E',
  },

  link: {
    fontSize: 12,

    lineHeight: 18,

    fontFamily: 'Inter_700Bold',

    color: '#275DAD',
  },
});