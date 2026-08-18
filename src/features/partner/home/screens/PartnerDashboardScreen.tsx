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

type IconName = keyof typeof Ionicons.glyphMap;

interface PartnerStat {
  id: string; value: string; label: string;
  icon: IconName; iconColor: string; iconBackground: string;
}
interface QuickAction {
  id: string; label: string; icon: IconName; route: string;
}
interface ScheduleItem { id: string; time: string; title: string; }
interface ActivityItem  { id: string; text: string; time: string; dotColor: string; }
interface MessageItem   {
  id: string; initials: string; name: string;
  preview: string; time: string; online?: boolean; unread?: number; route: string;
}

const STATS: PartnerStat[] = [
  { id: 'families',  value: '1,247', label: 'Families Served',  icon: 'people-outline',     iconColor: '#163B73', iconBackground: 'rgba(22,59,115,0.094)'  },
  { id: 'resources', value: '48',    label: 'Active Resources',  icon: 'cube-outline',       iconColor: '#275DAD', iconBackground: 'rgba(39,93,173,0.094)'  },
  { id: 'events',    value: '6',     label: 'Upcoming Events',   icon: 'calendar-outline',   iconColor: '#F4C542', iconBackground: 'rgba(244,197,66,0.094)' },
  { id: 'reports',   value: '12',    label: 'Open Reports',      icon: 'flag-outline',       iconColor: '#EF4444', iconBackground: 'rgba(239,68,68,0.094)'  },
  { id: 'jobs',      value: '23',    label: 'Published Jobs',    icon: 'briefcase-outline',  iconColor: '#22C55E', iconBackground: 'rgba(34,197,94,0.094)'  },
  { id: 'messages',  value: '8',     label: 'Unread Messages',   icon: 'chatbubble-outline', iconColor: '#F59E0B', iconBackground: 'rgba(245,158,11,0.094)' },
];

const QUICK_ACTIONS: QuickAction[] = [
  { id: 'installation', label: 'Installation Info', icon: 'business-outline',  route: '/(partner)/installation' },
  { id: 'events',       label: 'Events',            icon: 'calendar-outline',  route: '/(partner)/events'       },
  { id: 'reports',      label: 'Reports',           icon: 'flag-outline',      route: '/(partner)/reports'      },
  { id: 'jobs',         label: 'Job Mgmt.',          icon: 'briefcase-outline', route: '/(partner)/jobs'         },
];

const SCHEDULE: ScheduleItem[] = [
  { id: '1', time: '10:00 AM', title: 'Family Day Event Setup Review'       },
  { id: '2', time: '2:00 PM',  title: 'Q3 Resource Submissions Review'      },
  { id: '3', time: '4:30 PM',  title: 'Spouse Employment Workshop Planning' },
];

const ACTIVITIES: ActivityItem[] = [
  { id: '1', text: 'New report submitted by Rodriguez Family', time: '2 min ago', dotColor: '#FB2C36' },
  { id: '2', text: 'Job listing by Booz Allen approved',       time: '1 hr ago',  dotColor: '#00C950' },
  { id: '3', text: 'PCS Orientation event published',          time: '3 hrs ago', dotColor: '#51A2FF' },
];

const MESSAGES: MessageItem[] = [
  { id: 'pc-1', initials: 'RF', name: 'Rodriguez Family', preview: 'Thank you for the update!',              time: '2m',  online: true, unread: 3, route: '/(partner)/messages/pc-1' },
  { id: 'pc-2', initials: 'WS', name: 'Williams, Sarah',  preview: 'When is the next PCS orientation?',      time: '18m', online: true, unread: 1, route: '/(partner)/messages/pc-2' },
  { id: 'pc-3', initials: 'DM', name: 'Davis, Michael',   preview: 'Got it, appreciate the quick response.', time: '1h',                           route: '/(partner)/messages/pc-3' },
];

export default function PartnerDashboardScreen() {
  const router  = useRouter();
  const insets  = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [heavyFontsLoaded] = useFonts({ Inter_800ExtraBold, Inter_900Black });

  // Figma: max 385px screen, 20px padding each side → content 345px
  // 3 cols with 8px gap each: (345 - 8 - 8) / 3 = 109.66px
  const contentWidth = Math.min(width, 385) - 40;
  const cardWidth    = (contentWidth - 16) / 3;

  const topPadding = Math.max(insets.top, 12) + 64; // identity bar height

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <View style={styles.root}>

        {/* ── FIXED IDENTITY BAR ── */}
        <View style={[styles.identityBar, { paddingTop: Math.max(insets.top, 12) }]}>
          <View style={styles.identityLeft}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.avatar}
            >
              <Text style={[styles.avatarText, heavyFontsLoaded && { fontFamily: 'Inter_800ExtraBold' }]}>
                MT
              </Text>
            </LinearGradient>
            <View>
              <Text style={[styles.baseName, heavyFontsLoaded && { fontFamily: 'Inter_800ExtraBold' }]}>
                Fort Liberty
              </Text>
              <Text style={styles.baseType}>Base Partner</Text>
            </View>
          </View>
        </View>

        {/* ── SCROLL ── */}
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingTop: topPadding }]}
        >
          {/* HERO */}
          <View style={styles.heroGlass}>
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              <Text style={[styles.heroTitle, heavyFontsLoaded && { fontFamily: 'Inter_900Black' }]}>
                Good Morning 👋
              </Text>
              <Text style={styles.heroSubtitle}>Fort Liberty Base Partner</Text>
              <View style={styles.heroDateRow}>
                <Ionicons name="location-outline" size={11} color="#BEDBFF" />
                <Text style={styles.heroDate}>Saturday, July 19, 2026 · Fort Liberty, NC</Text>
              </View>
            </LinearGradient>
          </View>

          {/* ── QUICK STATISTICS ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>QUICK STATISTICS</Text>
            {/* Figma: 3-col grid, centered */}
            <View style={styles.statsGrid}>
              {STATS.map((stat) => (
                <View key={stat.id} style={[styles.statCard, { width: cardWidth }]}>
                  <View style={[styles.statIconWrap, { backgroundColor: stat.iconBackground }]}>
                    <Ionicons name={stat.icon} size={15} color={stat.iconColor} />
                  </View>
                  <Text style={[styles.statValue, heavyFontsLoaded && { fontFamily: 'Inter_900Black' }]}>
                    {stat.value}
                  </Text>
                  <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ── QUICK ACTIONS ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
            {/* Figma: same 3-col wrap, cards are centered (icon on top, label below) */}
            <View style={styles.actionsGrid}>
              {QUICK_ACTIONS.map((action) => (
                <Pressable
                  key={action.id}
                  onPress={() => router.push(action.route as any)}
                  style={({ pressed }) => [
                    styles.actionCard,
                    { width: cardWidth },
                    pressed && styles.pressed,
                  ]}
                >
                  <LinearGradient
                    colors={['#163B73', '#275DAD']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                    style={styles.actionIcon}
                  >
                    <Ionicons name={action.icon} size={19} color="#FFFFFF" />
                  </LinearGradient>
                  <Text style={styles.actionLabel} numberOfLines={1}>{action.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* ── TODAY'S SCHEDULE ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TODAY'S SCHEDULE</Text>
            <View style={styles.listCard}>
              {SCHEDULE.map((item, i) => (
                <View key={item.id} style={[styles.scheduleRow, i < SCHEDULE.length - 1 && styles.divider]}>
                  <View style={styles.timeBox}>
                    <Text style={styles.timeText}>{item.time}</Text>
                  </View>
                  <View style={styles.timeRule} />
                  <Text style={styles.scheduleTitle}>{item.title}</Text>
                  <Ionicons name="chevron-forward" size={13} color="#CBD5E1" />
                </View>
              ))}
            </View>
          </View>

          {/* ── RECENT ACTIVITIES ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RECENT ACTIVITIES</Text>
            <View style={styles.listCard}>
              {ACTIVITIES.map((item, i) => (
                <View key={item.id} style={[styles.activityRow, i < ACTIVITIES.length - 1 && styles.divider]}>
                  <View style={[styles.activityDot, { backgroundColor: item.dotColor }]} />
                  <Text style={styles.activityText} numberOfLines={1}>{item.text}</Text>
                  <Text style={styles.activityTime}>{item.time}</Text>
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
              {MESSAGES.map((msg, i) => (
                <Pressable
                  key={msg.id}
                  onPress={() => router.push(msg.route as any)}
                  style={({ pressed }) => [
                    styles.msgRow,
                    i < MESSAGES.length - 1 && styles.divider,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.msgAvatarWrap}>
                    <LinearGradient
                      colors={['#163B73', '#275DAD']}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                      style={styles.msgAvatar}
                    >
                      <Text style={styles.msgInitials}>{msg.initials}</Text>
                    </LinearGradient>
                    {msg.online && <View style={styles.onlineDot} />}
                  </View>
                  <View style={styles.msgCopy}>
                    <View style={styles.msgTop}>
                      <Text numberOfLines={1} style={styles.msgName}>{msg.name}</Text>
                      <Text style={styles.msgTime}>{msg.time}</Text>
                    </View>
                    <Text numberOfLines={1} style={styles.msgPreview}>{msg.preview}</Text>
                  </View>
                  {msg.unread ? (
                    <LinearGradient colors={['#163B73', '#275DAD']} style={styles.badge}>
                      <Text style={styles.badgeText}>{msg.unread}</Text>
                    </LinearGradient>
                  ) : null}
                </Pressable>
              ))}
            </View>
          </View>

          <View style={{ height: 116 }} />
        </ScrollView>
      </View>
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
  root: { flex: 1 },

  // ── identity bar ──
  identityBar: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
    paddingHorizontal: 20, paddingBottom: 10,
    flexDirection: 'row', alignItems: 'flex-end',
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
  baseName:   { fontSize: 13, lineHeight: 20, color: '#163B73', fontFamily: 'Inter_700Bold'   },
  baseType:   { fontSize: 10, lineHeight: 15, color: '#64748B', fontFamily: 'Inter_500Medium' },

  // ── scroll ──
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 24 },

  // ── hero ──
  heroGlass: {
    borderRadius: 16, padding: 1,
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    ...CARD_SHADOW,
  },
  hero:         { minHeight: 124, borderRadius: 16, padding: 20 },
  heroTitle:    { fontSize: 22, lineHeight: 33,  color: '#FFFFFF', fontFamily: 'Inter_700Bold'   },
  heroSubtitle: { fontSize: 14, lineHeight: 20,  color: '#DBEAFE', fontFamily: 'Inter_500Medium', marginTop: 2 },
  heroDateRow:  { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  heroDate:     { fontSize: 11, lineHeight: 16.5, color: '#BEDBFF', fontFamily: 'Inter_400Regular' },

  // ── sections ──
  section:    { marginTop: 16 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: {
    fontSize: 12, lineHeight: 18, letterSpacing: 0.3,
    color: '#163B73', fontFamily: 'Inter_700Bold', textTransform: 'uppercase',
  },
  seeAll: { fontSize: 10, color: '#275DAD', fontFamily: 'Inter_500Medium' },

  // ── stats grid: 3-col wrap, centered ──
  statsGrid: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', // ← centers the 3-per-row cards
    gap: 8,
  },
  statCard: {
    height: 107.75, padding: 12, borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    ...CARD_SHADOW,
  },
  statIconWrap: { width: 32, height: 32, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  statValue:    { marginTop: 8, fontSize: 19, lineHeight: 28.5, color: '#163B73', fontFamily: 'Inter_700Bold'    },
  statLabel:    { marginTop: 2, fontSize: 9,  lineHeight: 11.25, color: '#62748E', fontFamily: 'Inter_400Regular' },

  // ── actions grid: 3-col wrap, left-aligned, icon+label centered inside card ──
  actionsGrid: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start', // ← left-aligned so 4th card sits bottom-left
    gap: 8,
  },
  actionCard: {
    height: 90.5, padding: 12, borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    alignItems: 'center',       // ← icon + label horizontally centered
    justifyContent: 'center',   // ← vertically centered
    ...CARD_SHADOW,
  },
  actionIcon:  { width: 44, height: 44, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionLabel: {
    marginTop: 8, fontSize: 10, lineHeight: 12.5,
    textAlign: 'center', color: '#314158', fontFamily: 'Inter_600SemiBold',
  },

  // ── shared list card ──
  listCard: {
    marginTop: 8, borderRadius: 16, overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.50)',
    ...CARD_SHADOW,
  },
  divider: { borderBottomWidth: 1, borderBottomColor: 'rgba(241,245,249,0.60)' },

  // ── schedule ──
  scheduleRow:  { minHeight: 53, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  timeBox:      { width: 56, alignItems: 'center' },
  timeText:     { fontSize: 10, lineHeight: 12.5, textAlign: 'center', color: '#163B73', fontFamily: 'Inter_700Bold' },
  timeRule:     { width: 1, height: 28, backgroundColor: 'rgba(22,59,115,0.15)' },
  scheduleTitle:{ flex: 1, fontSize: 12, lineHeight: 18, color: '#314158', fontFamily: 'Inter_500Medium' },

  // ── activities ──
  activityRow:  { minHeight: 43, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  activityDot:  { width: 8, height: 8, marginTop: 6, borderRadius: 4 },
  activityText: { flex: 1, fontSize: 12, lineHeight: 18, color: '#45556C', fontFamily: 'Inter_400Regular' },
  activityTime: { fontSize: 10, lineHeight: 15, color: '#90A1B9', fontFamily: 'Inter_400Regular' },

  // ── messages ──
  msgRow:       { minHeight: 63, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  msgAvatarWrap:{ width: 36, height: 36, position: 'relative' },
  msgAvatar:    { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  msgInitials:  { fontSize: 12, lineHeight: 16, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },
  onlineDot:    { position: 'absolute', width: 12, height: 12, right: 0, bottom: 0, borderRadius: 6, backgroundColor: '#00C950', borderWidth: 2, borderColor: '#FFFFFF' },
  msgCopy:      { flex: 1, minWidth: 0 },
  msgTop:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  msgName:      { flex: 1, fontSize: 13, lineHeight: 20, color: '#1D293D', fontFamily: 'Inter_700Bold'    },
  msgTime:      { marginLeft: 6, fontSize: 10, lineHeight: 15, color: '#90A1B9', fontFamily: 'Inter_400Regular' },
  msgPreview:   { marginTop: 2, fontSize: 11, lineHeight: 16.5, color: '#62748E', fontFamily: 'Inter_400Regular' },
  badge:        { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  badgeText:    { fontSize: 9, lineHeight: 13.5, color: '#FFFFFF', fontFamily: 'Inter_700Bold' },

  pressed: { opacity: 0.7 },
});