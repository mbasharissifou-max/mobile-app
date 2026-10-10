// src/features/military/properties/components/detail/PropertyFeaturesSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import type { PropertyFeature } from '../../types/property.types';

interface PropertyFeaturesSectionProps {
  features: PropertyFeature[];
}

function FeatureIcon({
  icon,
  iconFamily,
}: {
  icon: string;
  iconFamily: 'ion' | 'mc';
}) {
  if (iconFamily === 'mc') {
    return <MaterialCommunityIcons name={icon as any} size={16} color="#275DAD" />;
  }
  return <Ionicons name={icon as any} size={16} color="#275DAD" />;
}

export function PropertyFeaturesSection({ features }: PropertyFeaturesSectionProps) {
  if (!features?.length) return null;

  return (
    <SectionBlock label="Property Features" noPadding>
      {features.map((feature, index) => (
        <View
          key={`${feature.label}-${feature.value}-${index}`}
          style={[
            styles.row,
            index < features.length - 1 && styles.rowBorder,
          ]}
        >
          <View style={styles.labelSide}>
            <FeatureIcon icon={feature.icon} iconFamily={feature.iconFamily} />
            <Text style={styles.label}>{feature.label}</Text>
          </View>
          <Text style={styles.value}>{feature.value}</Text>
        </View>
      ))}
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
    borderBottomColor: 'rgba(243, 244, 246, 0.8)',
  },
  labelSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#6A7282',
  },
  value: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#1E2939',
  },
});