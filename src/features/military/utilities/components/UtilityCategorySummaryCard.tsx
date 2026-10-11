import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  UtilityCategory,
} from '../types/utility.types';

import {
  GlassCard,
} from './GlassCard';

interface UtilityCategorySummaryCardProps {
  category: UtilityCategory;
}

interface UtilityCategorySummary {
  emoji: string;
  name: string;
  description: string;
  monthlyCost: string;
  setupTime: string;
}

const CATEGORY_SUMMARIES: Record<
  UtilityCategory,
  UtilityCategorySummary
> = {
  electricity: {
    emoji: '⚡',
    name: 'Electricity',
    description:
      'Essential power service for your new home. We partner with trusted local providers to help make setup simple.',
    monthlyCost: '$72–$110/mo',
    setupTime: '24–48 hrs',
  },

  gas: {
    emoji: '🔥',
    name: 'Gas',
    description:
      'Natural gas service for heating and cooking. Multiple providers may be available depending on your location.',
    monthlyCost: '$39–$65/mo',
    setupTime: '1–2 days',
  },

  water: {
    emoji: '💧',
    name: 'Water',
    description:
      'Municipal water and sewer services. Most military moves can be scheduled ahead of your arrival.',
    monthlyCost: '$24–$45/mo',
    setupTime: 'Next day',
  },

  internet: {
    emoji: '🌐',
    name: 'Internet',
    description:
      'High-speed internet essential for remote work, school, streaming, and staying connected during your move.',
    monthlyCost: '$49–$120/mo',
    setupTime: '1–3 days',
  },

  trash: {
    emoji: '🗑️',
    name: 'Trash',
    description: 'Waste collection and disposal services available for your property.',
    monthlyCost: '$20–$45/mo',
    setupTime: '1–3 days',
  },

  hoa: {
    emoji: '🏢',
    name: 'HOA',
    description: 'Property association services and community management information.',
    monthlyCost: 'Varies by property',
    setupTime: 'Contact association',
  },
};

export function UtilityCategorySummaryCard({
  category,
}: UtilityCategorySummaryCardProps) {
  const summary =
    CATEGORY_SUMMARIES[category];

  /*
   * SAFETY:
   * Never allow an invalid route value
   * to crash the screen.
   */
  if (!summary) {
    return null;
  }

  return (
    <GlassCard style={styles.card}>
      {/* Heading */}
      <View style={styles.headingRow}>
        <Text style={styles.emoji}>
          {summary.emoji}
        </Text>

        <View style={styles.headingCopy}>
          <Text style={styles.name}>
            {summary.name}
          </Text>

          <Text style={styles.serviceLabel}>
            Home Utility Service
          </Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionSection}>
        <Text style={styles.description}>
          {summary.description}
        </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>
            Est. Monthly Cost
          </Text>

          <Text style={styles.statValue}>
            {summary.monthlyCost}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>
            Avg. Setup Time
          </Text>

          <Text style={styles.statValue}>
            {summary.setupTime}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    padding: 16,
    backgroundColor: '#ffffff',
  },

  headingRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  emoji: {
    width: 36,
    fontSize: 36,
    lineHeight: 40,
    color: '#163B73',
  },

  headingCopy: {
    minHeight: 44,
    justifyContent: 'center',
  },

  name: {
    fontFamily: 'Inter_900Black',
    fontSize: 18,
    lineHeight: 27,
    color: '#163B73',
  },

  serviceLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    color: '#6A7282',
  },

  descriptionSection: {
    paddingTop: 16,
  },

  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 21,
    color: '#4A5565',
  },

  statsSection: {
    paddingTop: 16,
    flexDirection: 'row',
    gap: 8,
  },

  statCard: {
    flex: 1,
    height: 56,
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.60)',
  },

  statLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    lineHeight: 15,
    color: '#99A1AF',
  },

  statValue: {
    fontFamily: 'Inter_900Black',
    fontSize: 14,
    lineHeight: 21,
    color: '#163B73',
  },
});