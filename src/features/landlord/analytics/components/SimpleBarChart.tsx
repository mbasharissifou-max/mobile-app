import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { MonthlyDataPoint } from '../types/analytics.types';

interface Props {
  data: MonthlyDataPoint[];
  metric: 'views' | 'revenue' | 'inquiries';
  color: string;
}

export default function SimpleBarChart({ data, metric, color }: Props) {
  const maxValue = Math.max(...data.map((d) => d[metric]), 1);

  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(d) => d.month}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 10, paddingVertical: 8 }}
      renderItem={({ item }) => {
        const height = (item[metric] / maxValue) * 120;
        return (
          <View style={{ alignItems: 'center', width: 40 }}>
            <View style={{ width: 28, height, backgroundColor: color, borderRadius: 6, justifyContent: 'flex-end' }} />
            <Text style={styles.monthLabel}>{item.month}</Text>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  monthLabel: { color: colors.textMuted, fontSize: 11, fontWeight: '500', marginTop: 4 },
});