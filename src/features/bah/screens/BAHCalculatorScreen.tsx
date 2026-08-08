import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  Switch,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useBAHCalculator } from '../hooks/useBAHCalculator';
import { RankDropdown } from '../components/RankDropdown';
import { BAHResultCard } from '../components/BAHResultCard';
import { BudgetProperties } from '../components/BudgetProperties';
import { colors } from '@/shared/theme/colors';

export default function BAHCalculatorScreen() {
  const router = useRouter();
  const {
    rank,
    setRank,
    zipCode,
    setZipCode,
    withDependents,
    setWithDependents,
    yearsOfService,
    setYearsOfService,
    result,
    showResult,
    handleCalculate,
    reset,
  } = useBAHCalculator();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>BAH Calculator</Text>
          <Text style={styles.subtitle}>
            Estimate your housing allowance
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Rank */}
          <Text style={styles.fieldLabel}>Rank</Text>
          <View style={{ marginBottom: 16 }}>
            <RankDropdown value={rank} onSelect={setRank} />
          </View>

          {/* ZIP Code */}
          <Text style={styles.fieldLabel}>Duty Station ZIP Code</Text>
          <TextInput
            style={styles.input}
            value={zipCode}
            onChangeText={setZipCode}
            placeholder="e.g. 78234"
            placeholderTextColor={colors.textSecondary}
            keyboardType="number-pad"
            maxLength={5}
          />

          {/* With Dependents Toggle */}
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>With Dependents</Text>
            <Switch
              value={withDependents}
              onValueChange={setWithDependents}
              trackColor={{ false: 'rgba(0,0,0,0.1)', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Years of Service */}
          <Text style={styles.fieldLabel}>Years of Service</Text>
          <View style={styles.stepperRow}>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setYearsOfService(Math.max(0, yearsOfService - 1))}
            >
              <Ionicons name="remove" size={18} color={colors.textPrimary} />
            </Pressable>
            <Text style={styles.stepperValue}>{yearsOfService}</Text>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setYearsOfService(Math.min(30, yearsOfService + 1))}
            >
              <Ionicons name="add" size={18} color={colors.textPrimary} />
            </Pressable>
          </View>

          {/* Calculate Button */}
          <Pressable style={styles.calculateButton} onPress={handleCalculate}>
            <Text style={styles.calculateButtonText}>Calculate BAH</Text>
          </Pressable>

          {/* Reset (if result showing) */}
          {showResult && (
            <Pressable style={styles.resetButton} onPress={reset}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </Pressable>
          )}
        </View>

        {/* Result */}
        {showResult && result && (
          <View style={styles.resultContainer}>
            <BAHResultCard
              result={result}
              onFindProperties={() => router.push('/(military)/properties' as any)}
            />
            <BudgetProperties bahRate={result.monthlyRate} />
          </View>
        )}

        {/* Bottom spacer */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    marginTop: 4,
  },
  formCard: {
    marginHorizontal: 20,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 24,
    padding: 20,
    gap: 4,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  toggleLabel: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  stepperButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperValue: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
    minWidth: 30,
    textAlign: 'center',
  },
  calculateButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  calculateButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  resetButton: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  resetButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
  },
  resultContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
});