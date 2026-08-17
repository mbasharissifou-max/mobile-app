// src/features/landlord/properties/components/PropertyStatusBadge.tsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import type { PropertyStatus } from '../types/property.types';

// ---------------------------------------------------------------------------
// Figma badge tokens
// occupied  → green bg  rgba(34,197,94,0.12)   text #16A34A
// available → blue bg   rgba(39,93,173,0.12)   text #275DAD
// pending   → amber bg  rgba(245,158,11,0.15)  text #D97706
// draft     → same amber palette (design re-uses pending colours for draft)
// rejected  → red bg    rgba(239,68,68,0.12)   text #EF4444
// all       → muted      —  not shown as a badge
// ---------------------------------------------------------------------------
const STATUS_CONFIG: Record<
  PropertyStatus,
  { bg: string; text: string; label: string } | null
> = {
  all:       null,                                                              // no badge
  occupied:  { bg: 'rgba(34,197,94,0.12)',  text: '#16A34A', label: 'Occupied'  },
  available: { bg: 'rgba(39,93,173,0.12)', text: '#275DAD', label: 'Available' },
  pending:   { bg: 'rgba(245,158,11,0.15)', text: '#D97706', label: 'Pending'   },
  draft:     { bg: 'rgba(245,158,11,0.15)', text: '#D97706', label: 'Draft'     },
  rejected:  { bg: 'rgba(239,68,68,0.12)',  text: '#EF4444', label: 'Rejected'  },
};

interface Props {
  status: PropertyStatus;
}

export default function PropertyStatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status];
  if (!config) return null;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.label, { color: config.text }]}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
});
