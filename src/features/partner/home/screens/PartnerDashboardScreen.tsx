import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from '@expo-google-fonts/inter';
import { ScreenWrapper } from '@/shared/components';
import PartnerQuickActions from '../components/PartnerQuickActions';
import PartnerQuickActionsSkeleton from '../components/PartnerQuickActions.skeleton';
import {usePartnerDashboard} from '../hooks/usePartnerDashboard';
type IconName = keyof typeof Ionicons.glyphMap;

const initialsOf = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function PartnerDashboardScreen() {
  const {
    loading,
    error,
    refetch,
    stats,
    upcomingEventsCount,
    unreadNotifications,
    schedule,
    activityFeed,
    recentMessages,
    userName,
    baseName,
    greeting,
    date,
  } = usePartnerDashboard();
  const STATS = [
    { id: 'families', value: stats.familiesServed, label: 'Families Served', icon: 'people-outline' as const, iconColor: '#163B73', iconBackground: 'rgba(22,59,115,0.094)' },
    { id: 'resources', value: stats.activeResources, label: 'Active Resources', icon: 'cube-outline' as const, iconColor: '#275DAD', iconBackground: 'rgba(39,93,173,0.094)' },
    { id: 'events', value: upcomingEventsCount, label: 'Upcoming Events', icon: 'calendar-outline' as const, iconColor: '#F4C542', iconBackground: 'rgba(244,197,66,0.094)' },
    { id: 'reports', value: stats.openReports, label: 'Open Reports', icon: 'flag-outline' as const, iconColor: '#EF4444', iconBackground: 'rgba(239,68,68,0.094)' },
    { id: 'jobs', value: stats.publishedJobs, label: 'Published Jobs', icon: 'briefcase-outline' as const, iconColor: '#22C55E', iconBackground: 'rgba(34,197,94,0.094)' },
    { id: 'messages', value: stats.unreadMessages, label: 'Unread Messages', icon: 'chatbubble-outline' as const, iconColor: '#F59E0B', iconBackground: 'rgba(245,158,11,0.094)' },
  ];
  const { refreshControl } = usePullToRefresh(refetch);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [heavyFontsLoaded] = useFonts({ Inter_800ExtraBold, Inter_900Black });

  const contentWidth = Math.min(width, 385) - 40;
  const cardWidth = (contentWidth - 16) / 3;

  // ── CHANGE 1: topPadding removed ──

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
  <ScrollView
    style={styles.scroll}
    refreshControl={refreshControl}
    contentContainerStyle={[
      styles.scrollContent,
      {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      },
    ]}
    showsVerticalScrollIndicator={false}
  >
            {/* ── IDENTITY BAR — now a normal flow element, not absolute ── */}
        <View style={[styles.identityBar, { justifyContent: 'space-between' }]}>
          <View style={styles.identityLeft}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatar}
            >
              <Text style={[styles.avatarText, heavyFontsLoaded && { fontFamily: 'Inter_800ExtraBold' }]}>
                {initialsOf(userName) || 'BP'}
              </Text>
            </LinearGradient>
            <View>
              <Text style={[styles.baseName, heavyFontsLoaded && { fontFamily: 'Inter_800ExtraBold' }]}>
                {baseName || 'Your installation'}
              </Text>
              <Text style={styles.baseType}>Base Partner</Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push('/(partner)/notifications' as any)}
            style={styles.bellBtn}
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={22} color="#163B73" />
            {unreadNotifications > 0 && <View style={styles.bellDot} />}
          </Pressable>
        </View>
          {/* HERO */}
          <View style={styles.heroGlass}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              <Text style={[styles.heroTitle, heavyFontsLoaded && { fontFamily: 'Inter_900Black' }]}>
                {greeting} 👋
              </Text>
              <Text style={styles.heroSubtitle}>{baseName ? `${baseName} Base Partner` : 'Base Partner'}</Text>
              <View style={styles.heroDateRow}>
                <Ionicons name="location-outline" size={11} color="#BEDBFF" />
                <Text style={styles.heroDate}>{date}</Text>
              </View>
            </LinearGradient>
          </View>

          {error ? (
            <Pressable style={styles.errorBanner} onPress={() => refetch()}>
              <Ionicons name="cloud-offline-outline" size={14} color="#B91C1C" />
              <Text style={styles.errorBannerText}>{error}. Tap to retry.</Text>
            </Pressable>
          ) : null}

          {/* ── QUICK STATISTICS ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>QUICK STATISTICS</Text>
            <View style={styles.statsGrid}>
              {STATS.map((stat) => (
                <View key={stat.id} style={[styles.statCard, { width: cardWidth }]}>
                  <View style={[styles.statIconWrap, { backgroundColor: stat.iconBackground }]}>
                    <Ionicons name={stat.icon} size={18} color={stat.iconColor} />
                  </View>
                  <Text style={[styles.statValue, heavyFontsLoaded && { fontFamily: 'Inter_900Black' }]}>
                    {loading ? '–' : stat.value.toLocaleString()}
                  </Text>
                  <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>


{loading ? <PartnerQuickActionsSkeleton /> : <PartnerQuickActions />}

          {/* ── UPCOMING EVENTS ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>UPCOMING EVENTS</Text>
            <View style={styles.listCard}>
              {schedule.length === 0 ? (
                <Text style={styles.emptyRow}>No upcoming events. Create one from the Events tab.</Text>
              ) : (
                schedule.map((item, i) => (
                  <Pressable
                    key={item.id}
                    onPress={() => router.push(`/(partner)/events/${item.id}` as any)}
                    style={[styles.scheduleRow, i < schedule.length - 1 && styles.divider]}
                  >
                    <View style={styles.timeBox}>
                      <Text style={styles.timeText}>{item.time.split(' · ')[0]}</Text>
                      <Text style={styles.timeText}>{item.time.split(' · ')[1]}</Text>
                    </View>
                    <View style={styles.timeRule} />
                    <Text style={styles.scheduleTitle} numberOfLines={2}>{item.title}</Text>
                    <Ionicons name="chevron-forward" size={13} color="#CBD5E1" />
                  </Pressable>
                ))
              )}
            </View>
          </View>

          {/* ── RECENT ACTIVITIES ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RECENT ACTIVITIES</Text>
            <View style={styles.listCard}>
              {activityFeed.length === 0 ? (
                <Text style={styles.emptyRow}>No recent activity yet.</Text>
              ) : null}
              {activityFeed.map((item, i) => (
                <View key={item.id} style={[styles.activityRow, i < activityFeed.length - 1 && styles.divider]}>
                  <View style={[styles.activityDot, { backgroundColor: item.dotColor }]} />
                  <Text style={styles.activityText} numberOfLines={1}>{item.description}</Text>
                  <Text style={styles.activityTime}>{item.timestamp}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ── RECENT MESSAGES ── */}
          <View style={styles.section}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>RECENT MESSAGES</Text>
              <Pressable onPress={() => router.push('/(partner)/messages' as any)}>
                <Text style={styles.seeAll}>See All</Text>
              </Pressable>
            </View>

            <View style={styles.listCard}>
              {recentMessages.length === 0 ? (
                <Text style={styles.emptyRow}>No conversations yet.</Text>
              ) : null}
              {recentMessages.map((msg, i) => (
                <Pressable
                  key={msg.id}
                  onPress={() => router.push(`/(partner)/messages/${msg.id}` as any)}
                  style={({ pressed }) => [
                    styles.msgRow,
                    i < recentMessages.length - 1 && styles.divider,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.msgInner}>
                    {/* 1. Left Avatar */}
                    <View style={styles.msgAvatarWrap}>
                      <LinearGradient
                        colors={['#163B73', '#275DAD']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.msgAvatar}
                      >
                        <Text style={styles.msgInitials}>{msg.initials}</Text>
                      </LinearGradient>
                      {msg.isOnline && <View style={styles.onlineDot} />}
                    </View>

                    {/* 2. Content + Timestamp / Badge */}
                    <View style={styles.msgBody}>
                      {/* Top Row: Name + Time */}
                      <View style={styles.msgHeaderRow}>
                        <Text numberOfLines={1} style={styles.msgName}>
                          {msg.sender}
                        </Text>
                        <Text style={styles.msgTime}>{msg.time}</Text>
                      </View>

                      {/* Bottom Row: Preview + Unread Badge */}
                      <View style={styles.msgFooterRow}>
                        <Text numberOfLines={1} style={styles.msgPreview}>
                          {msg.preview}
                        </Text>
                        {msg.unreadCount ? (
                          <LinearGradient
                            colors={['#163B73', '#275DAD']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.badge}
                          >
                            <Text style={styles.badgeText}>{msg.unreadCount}</Text>
                          </LinearGradient>
                        ) : null}
                      </View>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={{ height: 116 }} />
        </ScrollView>
   
    </ScreenWrapper>
  );
}

const CARD_SHADOW = {
  shadowColor: '#163B73',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.09,
  shadowRadius: 24,
  elevation: 4,
} as const;

const styles = StyleSheet.create({
  // ── CHANGE 3: root is now a flex column (no relative positioning needed) ──
  root: { flex: 1 },

  pressed: {
    opacity: 0.7,
  },
  errorBanner: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
  },
  errorBannerText: { flex: 1, fontSize: 12, color: '#B91C1C', fontFamily: 'Inter_500Medium' },
  emptyRow: { padding: 16, fontSize: 12, color: '#90A1B9', fontFamily: 'Inter_400Regular' },

  // ── CHANGE 4: identityBar loses absolute/zIndex, gains background so it
  //              sits visually above the scroll content ──
  identityBar: {
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',

  },
  bellBtn: {
    width: 44, height: 44, borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#163B73', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  bellDot: {
    position: 'absolute', top: 9, right: 9, width: 9, height: 9, borderRadius: 5,
    backgroundColor: '#FB2C36', borderWidth: 1.5, borderColor: '#FFFFFF',
  },
  identityLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 40, height: 40, borderRadius: 14,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.40)',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#163B73', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 6, elevation: 4,
  },
  avatarText: { fontSize: 14, lineHeight: 21, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },
  baseName: { fontSize: 13, lineHeight: 20, color: '#163B73', fontFamily: 'Inter_700Bold' },
  baseType: { fontSize: 10, lineHeight: 15, color: '#64748B', fontFamily: 'Inter_500Medium' },

  // ── scroll ──
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 24 },

  // ── hero ──
  heroGlass: {
    borderRadius: 16, padding: 1,
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    ...CARD_SHADOW,
  },
  hero: { minHeight: 124, borderRadius: 16, padding: 20 },
  heroTitle: { fontSize: 22, lineHeight: 33, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },
  heroSubtitle: { fontSize: 14, lineHeight: 20, color: '#DBEAFE', fontFamily: 'Inter_500Medium', marginTop: 2 },
  heroDateRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  heroDate: { fontSize: 11, lineHeight: 16.5, color: '#BEDBFF', fontFamily: 'Inter_400Regular' },

  // ── sections ──
  section: { marginTop: 16 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: {
    fontSize: 12, lineHeight: 18, letterSpacing: 0.3,
    color: '#163B73', fontFamily: 'Inter_700Bold', textTransform: 'uppercase',
  },
  seeAll: { fontSize: 13, color: '#275DAD', fontFamily: 'Inter_500Medium' },

  // ── stats grid ──
  statsGrid: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  statCard: {
    height: 108.75, padding: 12, borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    ...CARD_SHADOW,
  },
  statIconWrap: { width: 32, height: 32, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  statValue: { marginTop: 8, fontSize: 19, lineHeight: 28.5, color: '#163B73', fontFamily: 'Inter_700Bold' },
  statLabel: { marginTop: 2, fontSize: 9, lineHeight: 11.25, color: '#62748E', fontFamily: 'Inter_400Regular' },





  // ── shared list card container ──
  listCard: {
    marginTop: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.50)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.60)',
  },

  // ── schedule ──
  scheduleRow: { minHeight: 53, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  timeBox: { width: 56, alignItems: 'center' },
  timeText: { fontSize: 10, lineHeight: 12.5, textAlign: 'center', color: '#163B73', fontFamily: 'Inter_700Bold' },
  timeRule: { width: 1, height: 28, backgroundColor: 'rgba(22,59,115,0.15)' },
  scheduleTitle: { flex: 1, fontSize: 12, lineHeight: 18, color: '#314158', fontFamily: 'Inter_500Medium' },

  // ── activities ──
  activityRow: { minHeight: 43, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  activityDot: { width: 8, height: 8, marginTop: 6, borderRadius: 4 },
  activityText: { flex: 1, fontSize: 12, lineHeight: 18, color: '#45556C', fontFamily: 'Inter_400Regular' },
  activityTime: { fontSize: 10, lineHeight: 15, color: '#90A1B9', fontFamily: 'Inter_400Regular' },

  // ── message row layout ──
  msgRow: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  msgInner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 20,
  },
  msgAvatarWrap: {
    width: 44,
    height: 44,
    position: 'relative',
  },
  msgAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  msgInitials: {
    fontSize: 13,
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
  },
  onlineDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    right: 0,
    bottom: 0,
    borderRadius: 6,
    backgroundColor: '#00C950',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  msgBody: {
    flex: 1,
    justifyContent: 'center',
    gap: 3,
  },
  msgHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  msgFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  msgName: {
    flex: 1,
    fontSize: 14,
    lineHeight: 18,
    color: '#1D293D',
    fontFamily: 'Inter_700Bold',
  },
  msgPreview: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    color: '#62748E',
    fontFamily: 'Inter_400Regular',
  },
  msgTime: {
    fontSize: 11,
    color: '#90A1B9',
    fontFamily: 'Inter_400Regular',
  },
  badge: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
  },
});
