import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { usePartnerDashboard } from '../hooks/usePartnerDashboard';

export default function PartnerGreetingHeader() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { greeting, baseName, date } = usePartnerDashboard();

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.greeting, { fontSize: 24 * scale }]}>{greeting} 👋</Text>
          <Text style={[styles.subtitle, { fontSize: 14 * scale }]}>{baseName} Base Partner</Text>
          <Text style={[styles.date, { fontSize: 12 * scale }]}>{date} · {baseName}, NC</Text>
        </View>
        <Pressable
          onPress={() => router.push('/(partner)/notifications' as any)}
          style={[styles.bellBtn, { width: 48 * scale, height: 48 * scale }]}
        >
          <Ionicons name="notifications-outline" size={22 * scale} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  greeting: { color: colors.textPrimary, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: colors.textSecondary, marginBottom: 2 },
  date: { color: colors.textMuted },
  bellBtn: { borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.8)', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', justifyContent: 'center', alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, marginLeft: 12 },
});