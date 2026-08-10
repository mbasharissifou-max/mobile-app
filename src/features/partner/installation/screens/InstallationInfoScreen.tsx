import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { INSTALLATION } from '../constants/installationData';
export default function InstallationInfoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 4, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Installation Info</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 16 }}>
          <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 20, gap: 8 }}>
            <Text style={{ color: colors.textPrimary, fontSize: 20, fontWeight: '700' }}>{INSTALLATION.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ionicons name="location-outline" size={16} color={colors.primary} /><Text style={{ color: colors.textSecondary, fontSize: 14 }}>{INSTALLATION.location}</Text></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ionicons name="person-outline" size={16} color={colors.primary} /><Text style={{ color: colors.textSecondary, fontSize: 14 }}>Commander: {INSTALLATION.commander}</Text></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ionicons name="people-outline" size={16} color={colors.primary} /><Text style={{ color: colors.textSecondary, fontSize: 14 }}>Population: {INSTALLATION.population.toLocaleString()}</Text></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ionicons name="calendar-outline" size={16} color={colors.primary} /><Text style={{ color: colors.textSecondary, fontSize: 14 }}>Established: {INSTALLATION.established}</Text></View>
          </View>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}
