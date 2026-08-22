import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

export default function SettingsHubScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.sectionCard}>
          <MenuRow
            icon="person-outline"
            label="Edit Profile"
            onPress={() => router.push('/(partner)/profile/edit' as any)}
          />
          <MenuRow
            icon="lock-closed-outline"
            label="Change Password"
            onPress={() => router.push('/(partner)/profile/settings/security' as any)}
          />
          <MenuRow
            icon="ribbon-outline"
            label="Membership"
            last
            onPress={() => router.push('/(partner)/profile/membership' as any)}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

function MenuRow({
  icon,
  label,
  last = false,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  last?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.menuRow, !last && styles.menuRowBordered]} onPress={onPress}>
      <View style={styles.menuIconCircle}>
        <Ionicons name={icon} size={14} color={colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={13} color={colors.borderStrong} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  sectionCard: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  menuRowBordered: { borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)' },
  menuIconCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primaryXLight, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 14, fontFamily: 'Inter_500Medium', color: colors.textPrimary },
});
