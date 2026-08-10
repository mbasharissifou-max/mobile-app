import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';

interface Props {
  step: number;
  totalSteps: number;
  title: string;
  onBack: () => void;
}

export default function WizardProgressBar({ step, totalSteps, title, onBack }: Props) {
  const progress = step / totalSteps;

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <Pressable onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.stepLabel}>Step {step} of {totalSteps}</Text>
        <View style={{ width: 36 }} />
      </View>
      <Text style={styles.stepTitle}>{title}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${progress * 100}%` as any }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.mutedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  stepTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.mutedBg,
    overflow: 'hidden',
  },
  fill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
});