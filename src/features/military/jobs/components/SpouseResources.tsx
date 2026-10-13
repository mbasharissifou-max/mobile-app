// src/features/military/jobs/components/SpouseResources.tsx
// Programs that help military spouses find work — shown under the job list
// (and when there are no jobs yet) so the tab is always useful.
import React from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

const LINKS: { title: string; subtitle: string; url: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  {
    title: 'MSEP Job Search',
    subtitle: 'Military Spouse Employment Partnership — employers committed to hiring spouses',
    url: 'https://msepjobs.militaryonesource.mil',
    icon: 'briefcase-outline',
  },
  {
    title: 'Military OneSource',
    subtitle: 'Spouse education & career coaching (SECO) — free for military families',
    url: 'https://www.militaryonesource.mil',
    icon: 'school-outline',
  },
  {
    title: 'USAJOBS',
    subtitle: 'Federal jobs — military spouses may qualify for hiring preference',
    url: 'https://www.usajobs.gov',
    icon: 'flag-outline',
  },
  {
    title: 'Hiring Our Heroes',
    subtitle: 'Fellowships, hiring events and job boards for military spouses',
    url: 'https://www.hiringourheroes.org',
    icon: 'people-outline',
  },
];

export function SpouseResources() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Spouse employment resources</Text>
      {LINKS.map((l) => (
        <Pressable
          key={l.url}
          style={styles.row}
          onPress={() => Linking.openURL(l.url).catch(() => {})}
          accessibilityRole="link"
        >
          <View style={styles.iconWrap}>
            <Ionicons name={l.icon} size={18} color={colors.primary} />
          </View>
          <View style={styles.textCol}>
            <Text style={styles.title}>{l.title}</Text>
            <Text style={styles.subtitle}>{l.subtitle}</Text>
          </View>
          <Ionicons name="open-outline" size={16} color={colors.textMuted} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 24, paddingBottom: 100, gap: 10 },
  heading: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: colors.primary, marginBottom: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(22,59,115,0.08)',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(22,59,115,0.08)',
  },
  textCol: { flex: 1, gap: 2 },
  title: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  subtitle: { fontSize: 12, fontFamily: 'Inter_400Regular', color: colors.textMuted },
});
