// src/features/partner/profile/screens/PartnerProfileScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePartnerProfile } from '../hooks/usePartnerProfile';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useState } from 'react';
export default function PartnerProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, stats, handleSignOut, refetch, loading, error } = usePartnerProfile();
  const { refreshControl } = usePullToRefresh(refetch);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);


  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const displayName = [user.rank, user.name].filter(Boolean).join(' ') || 'Base Partner';
  const goEdit = () => router.push('/(partner)/profile/edit' as any);

  return (
    <View style={styles.root}>
  



      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
              <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
 <Pressable
  accessibilityRole="button"
  accessibilityLabel="Settings"
  style={styles.settingsButton}
  onPress={() => router.push('/(partner)/profile/settings-hub' as any)}
>
  <Ionicons name="settings-outline" size={15} color="#163B73" />
</Pressable>
      </View>
        <View style={styles.profileCardMargin}>
          <View style={styles.profileCard}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.banner}
            >
              <View style={styles.bannerCircleLarge} />
              <View style={styles.bannerCircleSmall} />
            </LinearGradient>

            <View style={styles.profileInfoWrap}>
              <View style={styles.avatarRow}>
                <View style={styles.avatarWrap}>
                  <LinearGradient
                    colors={['#163B73', '#275DAD']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatar}
                  >
                    {user.avatarUrl ? (
                      <Image source={{ uri: user.avatarUrl }} style={styles.avatarImage} />
                    ) : (
                      <Text style={styles.avatarText}>{initials}</Text>
                    )}
                  </LinearGradient>
                  <View style={styles.avatarBadge}>
                    <Ionicons name="star" size={12} color="#F4C542" />
                  </View>
                </View>

                <View style={styles.nameCol}>
                  <Text style={styles.name} numberOfLines={2}>
                    {displayName}
                  </Text>
                  <Text style={styles.roleLine} numberOfLines={1}>
                    {user.baseName ? `Base Partner · ${user.baseName}` : 'Base Partner'}
                  </Text>
                  {user.isVerified && (
                    <View style={styles.verifiedRow}>
                      <Ionicons name="shield-checkmark" size={11} color="#00C950" />
                      <Text style={styles.verifiedText}>Verified Base Partner</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>
        </View>

        {loading && !user.name ? (
          <View style={styles.stateBox}>
            <ActivityIndicator color="#163B73" />
          </View>
        ) : null}
        {error && !user.name ? (
          <View style={styles.stateBox}>
            <Text style={styles.stateText}>{error} Pull down to try again.</Text>
          </View>
        ) : null}

        <View style={styles.statsRow}>
          {[
            { label: 'Families', value: stats.familiesServed },
            { label: 'Resources', value: stats.activeResources },
            { label: 'Events', value: stats.eventsHosted },
            { label: 'Jobs', value: stats.publishedJobs },
          ].map((item) => (
            <View key={item.label} style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <Section title="Contact Information">
          <InfoRow icon="mail-outline" label="Official Email" value={user.email} onPress={goEdit} />
          <InfoRow icon="call-outline" label="Office Phone" value={user.phone} emptyText="Add a phone number" onPress={goEdit} />
          <InfoRow
            icon="location-outline"
            label="Office Address"
            value={user.officeAddress}
            emptyText="Add it under Installation Information"
            onPress={() => router.push('/(partner)/profile/installation' as any)}
          />
          <InfoRow
            icon="time-outline"
            label="Working Hours"
            value={user.workingHours}
            emptyText="Add it under Installation Information"
            onPress={() => router.push('/(partner)/profile/installation' as any)}
            last
          />
        </Section>

        <Section title="Quick Menu">
          <MenuRow icon="business-outline" label="Installation Information" onPress={() => router.push('/(partner)/profile/installation' as any)} />
          <MenuRow icon="help-circle-outline" label="Help Center" onPress={() => router.push('/(partner)/profile/settings/help-center' as any)} />
          <MenuRow icon="book-outline" label="FAQ" onPress={() => router.push('/(partner)/profile/settings/faq' as any)} />
          <MenuRow icon="information-circle-outline" label="About HouseOps" onPress={() => router.push('/(partner)/profile/settings/about' as any)} />
          <MenuRow icon="document-text-outline" label="Terms & Conditions" onPress={() => router.push('/(partner)/profile/settings/terms' as any)} />
          <MenuRow icon="shield-outline" label="Privacy Policy" onPress={() => router.push('/(partner)/profile/settings/privacy' as any)} />
          <MenuRow
            icon="log-out-outline"
            label="Sign Out"
            destructive
            last
            onPress={() => setShowSignOutConfirm(true)}
          />
        </Section>
      </ScrollView>
        <ConfirmModal
        visible={showSignOutConfirm}
        title="Sign Out?"
        message="Are you sure you want to sign out?"
        confirmLabel="Sign Out"
        variant="danger"
        onCancel={() => setShowSignOutConfirm(false)}
        onConfirm={() => {
          setShowSignOutConfirm(false);
          handleSignOut();
        }}
      />
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.sectionOuter}>
      <View style={styles.sectionLabelWrap}>
        <Text style={styles.sectionLabel}>{title.toUpperCase()}</Text>
      </View>
      <View style={styles.sectionCardMargin}>
        <View style={styles.sectionCard}>{children}</View>
      </View>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
  emptyText = 'Not added',
  onPress,
  last = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  emptyText?: string;
  onPress?: () => void;
  last?: boolean;
}) {
  const content = (
    <>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={13} color="#163B73" />
      </View>
      <View style={styles.infoTextCol}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={[styles.infoValue, !value && styles.infoValueEmpty]}>{value || emptyText}</Text>
      </View>
      {onPress ? <Ionicons name="chevron-forward" size={13} color="#CAD5E2" /> : null}
    </>
  );
  const rowStyle = [styles.infoRow, !last && styles.infoRowBordered];
  return onPress ? (
    <Pressable style={rowStyle} onPress={onPress} accessibilityRole="button" accessibilityLabel={label}>
      {content}
    </Pressable>
  ) : (
    <View style={rowStyle}>{content}</View>
  );
}

function MenuRow({
  icon,
  label,
  destructive = false,
  last = false,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  destructive?: boolean;
  last?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.menuRow, !last && styles.menuRowBordered]} onPress={onPress}>
      <View style={[styles.menuIconCircle, destructive && styles.menuIconCircleDestructive]}>
        <Ionicons name={icon} size={14} color={destructive ? '#EF4444' : '#163B73'} />
      </View>
      <Text style={[styles.menuLabel, destructive && styles.menuLabelDestructive]}>{label}</Text>
      {!destructive && <Ionicons name="chevron-forward" size={13} color="#CAD5E2" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  glow1: {
    position: 'absolute',
    width: 220,
    height: 220,
    left: '50%',
    marginLeft: -110 + 27.5,
    top: 80,
    backgroundColor: 'rgba(39, 93, 173, 0.08)',
    borderRadius: 110,
  },
  glow2: {
    position: 'absolute',
    width: 180,
    height: 180,
    left: -30,
    top: 444,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
    borderRadius: 90,
  },
  glow3: {
    position: 'absolute',
    width: 140,
    height: 140,
    left: '28%',
    top: 320,
    backgroundColor: 'rgba(244, 197, 66, 0.04)',
    borderRadius: 70,
  },
  scroll: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
  },
  settingsButton: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  profileCardMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  profileCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  banner: {
    width: '100%',
    height: 96,
    overflow: 'hidden',
  },
  bannerCircleLarge: {
    position: 'absolute',
    width: 80,
    height: 80,
    right: -40 + 30,
    top: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 9999,
  },
  bannerCircleSmall: {
    position: 'absolute',
    width: 48,
    height: 48,
    right: -24 + 30,
    top: -12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 9999,
  },
  profileInfoWrap: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    marginTop: -40,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 22,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  stateBox: { alignItems: 'center', paddingTop: 24, paddingHorizontal: 20 },
  stateText: { fontSize: 13, fontFamily: 'Inter_400Regular', color: '#62748E', textAlign: 'center' },
  statsRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingTop: 16 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  statValue: { fontSize: 18, lineHeight: 24, fontFamily: 'Inter_700Bold', color: '#163B73' },
  statLabel: { fontSize: 11, lineHeight: 16, fontFamily: 'Inter_500Medium', color: '#62748E' },
  infoValueEmpty: { color: '#90A1B9', fontFamily: 'Inter_400Regular' },
  avatarText: {
    fontSize: 22,
    lineHeight: 33,
    fontFamily: 'Inter_900Black',
    fontWeight: '900',
    color: '#FFFFFF',
  },
  avatarBadge: {
    position: 'absolute',
    width: 24,
    height: 24,
    right: -8,
    bottom: -8,
    borderRadius: 9999,
    backgroundColor: '#163B73',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameCol: {
    flex: 1,
    paddingTop: 12,
  },
  name: {
    fontSize: 17,
    lineHeight: 26,
    fontFamily: 'Inter_900Black',
    fontWeight: '900',
    color: '#1D293D',
  },
  roleLine: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#62748E',
    marginTop: 2,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  verifiedText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#00A63E',
  },
  sectionOuter: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabelWrap: {
    paddingHorizontal: 4,
  },
  sectionLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    letterSpacing: 0.55,
    color: '#90A1B9',
  },
  sectionCardMargin: {
    paddingTop: 8,
  },
  sectionCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  infoRowBordered: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_500Medium',
    fontWeight: '500',
    color: '#90A1B9',
  },
  infoValue: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    color: '#1D293D',
    marginTop: 0,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuRowBordered: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  menuIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconCircleDestructive: {
    backgroundColor: '#FEF2F2',
  },
  menuLabel: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_500Medium',
    fontWeight: '500',
    color: '#314158',
  },
  menuLabelDestructive: {
    color: '#FB2C36',
  },
});
