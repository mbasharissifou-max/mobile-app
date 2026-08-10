import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { QuickStat } from '../types/partner.types';

interface Props { quickStats: QuickStat[]; }

export default function PartnerStatGrid({ quickStats }: Props) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;

  const cardWidth = (width - 40 - 8) / 2;

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {quickStats.map((stat) => (
          <Pressable
            key={stat.id}
            onPress={() => router.push(stat.route as any)}
            style={[styles.card, { width: cardWidth, paddingVertical: 16 * scale, paddingHorizontal: 14 * scale }]}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <Text style={[styles.value, { fontSize: 22 * scale, color: stat.isAlert ? colors.error : colors.primary }]}>{stat.value.toLocaleString()}</Text>
              <Ionicons name={stat.icon} size={22} color={colors.primary} />
            </View>
            <Text style={[styles.label, { fontSize: 12 * scale }]}>{stat.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20 },
  value: { fontWeight: '700' },
  label: { color: colors.textSecondary, fontWeight: '500' },
});