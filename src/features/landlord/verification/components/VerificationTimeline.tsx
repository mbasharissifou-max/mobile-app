import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { VerificationStep } from '../types/verification.types';
import VerificationStepRow from './VerificationStepRow';

interface Props { steps: VerificationStep[]; }

export default function VerificationTimeline({ steps }: Props) {
  return (
    <View style={{ paddingLeft: 10 }}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const isActive = step.status === 'completed' || step.status === 'in_progress';
        return (
          <View key={step.id} style={{ flexDirection: 'row' }}>
            <View style={{ width: 28, alignItems: 'center', paddingTop: 8 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: isActive ? colors.primary : colors.mutedBg, marginTop: 4 }} />
              {!isLast && <View style={{ width: 2, flex: 1, backgroundColor: isActive ? colors.primary : colors.mutedBg, marginTop: 4 }} />}
            </View>
            <View style={{ flex: 1, paddingBottom: isLast ? 0 : 4 }}>
              <VerificationStepRow step={step} />
            </View>
          </View>
        );
      })}
    </View>
  );
}