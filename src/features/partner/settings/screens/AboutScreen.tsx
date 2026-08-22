import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ABOUT_STATS } from '../constants/settingsData';
import { colors } from '@/shared/theme/colors';

export default function AboutScreen() {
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
          <Text style={styles.headerTitle}>About</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Ionicons name="home" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.appName}>HouseOps Partners</Text>
          <Text style={styles.tagline}>Supporting military families at your installation</Text>
        </View>

        <View style={styles.statsRow}>
          {ABOUT_STATS.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Our Mission</Text>
          <Text style={styles.cardText}>
            To give installation partners and community organizations the tools they need to reach military families with housing resources, job openings, and local events — right when families need them most.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Our Vision</Text>
          <Text style={styles.cardText}>
            A world where every installation partner can connect with incoming and current families in one place, so no one falls through the cracks during a move.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>The Story</Text>
          <Text style={styles.cardText}>
            HouseOps Partners was built alongside the installation staff and community organizations who support military families every day. We saw how scattered that support could be — spread across flyers, email chains, and word of mouth — so we built a single portal to bring it together.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact</Text>
          <View style={styles.contactRow}>
            <Ionicons name="mail" size={16} color={colors.textSecondary} />
            <Text style={styles.contactText}>partners@houseops.com</Text>
          </View>
          <View style={styles.socialRow}>
            <View style={styles.socialIcon}><Ionicons name="logo-twitter" size={18} color={colors.primary} /></View>
            <View style={styles.socialIcon}><Ionicons name="logo-instagram" size={18} color={colors.primary} /></View>
            <View style={styles.socialIcon}><Ionicons name="logo-linkedin" size={18} color={colors.primary} /></View>
          </View>
        </View>

        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.copyright}>© 2024 HouseOps. All rights reserved.</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  logoSection: { alignItems: 'center', paddingHorizontal: 20, paddingBottom: 24, gap: 8 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  appName: { fontSize: 24, fontFamily: 'Inter_700Bold', color: colors.textPrimary },
  tagline: { fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  statsRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 20, fontFamily: 'Inter_700Bold', color: colors.primary },
  statLabel: { fontSize: 11, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  card: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 8, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  cardText: { fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.textSecondary, lineHeight: 22 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  contactText: { fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.primary },
  socialRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  socialIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(59,130,246,0.08)', justifyContent: 'center', alignItems: 'center' },
  version: { fontSize: 12, fontFamily: 'Inter_400Regular', color: colors.textSecondary, textAlign: 'center', marginTop: 8 },
  copyright: { fontSize: 11, fontFamily: 'Inter_400Regular', color: colors.textSecondary, textAlign: 'center', marginTop: 4 },
});
