// LandlordDashboardScreen.tsx

import React from 'react';

import {
  Image,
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

import { AnnouncementsCard } from '@/features/announcements/AnnouncementsCard';
import LandlordQuickActions from '../components/LandlordQuickActions';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

import { useAuth } from '@/shared/context/AuthContext';

import { useGetMeQuery } from '@/features/landlord/profile/services/landlordProfileApi';

import { useLandlordDashboard } from '../hooks/useLandlordDashboard';

import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';

import { useMarkNotificationReadMutation } from '@/features/notifications/notificationsApi';

import type { ActivityItem } from '../types/landlord.types';

/*
|--------------------------------------------------------------------------
| Presentation helpers (all numbers/text come from useLandlordDashboard)
|--------------------------------------------------------------------------
*/

type IconName = keyof typeof Ionicons.glyphMap;

const ACTIVITY_ICONS: Record<ActivityItem['type'], IconName> = {
  property_approved: 'checkmark-circle-outline',
  new_inquiry: 'chatbox-outline',
  property_viewed: 'eye-outline',
  verification_done: 'shield-outline',
  new_message: 'chatbubble-outline',
};

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

export default function LandlordDashboardScreen() {
  const router = useRouter();

  const insets = useSafeAreaInsets();

  const {
    stats,
    activities,
    recentMessages,
    unreadNotificationCount,
    refetch,
  } = useLandlordDashboard();

  const { refreshControl } = usePullToRefresh(refetch);

  const [markNotificationRead] = useMarkNotificationReadMutation();

  const statItems = [
    { id: 'total', label: 'Total', value: String(stats.totalListings) },
    { id: 'occupied', label: 'Occupied', value: String(stats.occupiedCount) },
    { id: 'vacant', label: 'Vacant', value: String(stats.vacantCount) },
    { id: 'pending', label: 'Pending', value: String(stats.pendingCount) },
  ];

  const revenueChange = stats.revenueChange;

  const { width } = useWindowDimensions();

  /*
   * Figma base artboard is 393px.
   * Do not stretch the design beyond it.
   */
  const screenWidth = Math.min(width, 393);

  const contentWidth = screenWidth - 40;

  const statWidth = (contentWidth - 12) / 2;

  /*
   * Header identity — real data for the signed-in landlord.
   */
  const { user } = useAuth();

  const { data: me } = useGetMeQuery();

  const [avatarFailed, setAvatarFailed] = React.useState(false);

  const fullName = (me?.name ?? user?.name ?? '').trim();

  const firstName = fullName.split(/\s+/)[0] ?? '';

  const companyName =
    me?.landlordProfile?.companyName?.trim() || 'Landlord';

  const avatarUrl = me?.avatarUrl ?? null;

  const initials = fullName
    ? fullName
        .split(/\s+/)
        .map((word) => word.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'L';

  const hour = new Date().getHours();

  const timeGreeting =
    hour < 12
      ? 'Good morning'
      : hour < 17
        ? 'Good afternoon'
        : 'Good evening';

  const greetingLine = firstName
    ? `${timeGreeting}, ${firstName}`
    : timeGreeting;

  // A new avatar URL deserves a fresh attempt after an earlier load failure.
  React.useEffect(() => {
    setAvatarFailed(false);
  }, [avatarUrl]);

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}

        <View
          style={[
            styles.header,
            {
              paddingTop: insets.top + 12,
            },
          ]}
        >
          <View style={styles.headerIdentity}>
            <Pressable
              hitSlop={8}
              onPress={() =>
                router.push('/(landlord)/profile' as any)
              }
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              style={({ pressed }) => pressed && styles.pressed}
            >
              {avatarUrl && !avatarFailed ? (
                <Image
                  source={{ uri: avatarUrl }}
                  style={styles.headerAvatar}
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <View
                  style={[
                    styles.headerAvatar,
                    styles.headerAvatarFallback,
                  ]}
                >
                  <Text style={styles.headerAvatarInitials}>
                    {initials}
                  </Text>
                </View>
              )}
            </Pressable>

            <View style={styles.headerText}>
              <Text style={styles.companyName} numberOfLines={1}>
                {companyName}
              </Text>

              <Text style={styles.headerGreeting} numberOfLines={1}>
                {greetingLine}
              </Text>
            </View>
          </View>

          <Pressable
            hitSlop={8}
            onPress={() =>
              router.push(
                '/(landlord)/notifications' as any
              )
            }
            style={({ pressed }) => [
              styles.notificationButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={26}
              color="#163B73"
            />

            {unreadNotificationCount > 0 && (
              <View style={styles.notificationDot} />
            )}
          </Pressable>
        </View>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <AnnouncementsCard seeAllRoute="/(landlord)/announcements" />

        <View style={styles.mainContent}>
          {/* =================================================
              HERO
          ================================================= */}

          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{
              x: 0.08,
              y: 0.05,
            }}
            end={{
              x: 0.92,
              y: 0.95,
            }}
            style={styles.heroCard}
          >
            {/* Decorative Figma circles */}

            <View
              pointerEvents="none"
              style={styles.heroCircleOne}
            />

            <View
              pointerEvents="none"
              style={styles.heroCircleTwo}
            />

            <Text style={styles.heroSubtitle}>
              Manage your properties efficiently.
            </Text>

            <Text style={styles.heroTitle}>
              {firstName ? `Hello ${firstName} 👋` : 'Hello 👋'}
            </Text>

            {/* Stats */}

            <View style={styles.statsGrid}>
              {statItems.map((item) => (
                <View
                  key={item.id}
                  style={[
                    styles.statCard,
                    {
                      width: statWidth - 20,
                    },
                  ]}
                >
                  <Text style={styles.statLabel}>
                    {item.label}
                  </Text>

                  <Text style={styles.statValue}>
                    {item.value}
                  </Text>
                </View>
              ))}
            </View>

            {/* Revenue */}

            <View style={styles.revenueCard}>
              <View>
                <Text style={styles.revenueLabel}>
                  Monthly Rent Roll
                </Text>

                <Text style={styles.revenueValue}>
                  ${stats.monthlyRevenue.toLocaleString('en-US')}
                </Text>
              </View>

              {revenueChange !== 0 && (
                <View style={styles.revenueTrend}>
                  <Ionicons
                    name={revenueChange > 0 ? 'trending-up' : 'trending-down'}
                    size={14}
                    color="rgba(255,255,255,0.80)"
                  />

                  <Text style={styles.revenueTrendText}>
                    {revenueChange > 0 ? '+' : ''}
                    {revenueChange}%
                  </Text>
                </View>
              )}
            </View>
          </LinearGradient>

          {/* =================================================
              QUICK ACTIONS
          ================================================= */}

          <LandlordQuickActions />

          {/* =================================================
              RECENT ACTIVITY
          ================================================= */}

          <View style={styles.activitySection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitleInline}>
                Recent Activity
              </Text>

              <Pressable
                hitSlop={8}
                onPress={() =>
                  router.push('/(landlord)/notifications' as any)
                }
              >
                <Text style={styles.seeAll}>See All</Text>
              </Pressable>
            </View>

            <View style={styles.activityCard}>
              {activities.length === 0 ? (
                <View style={styles.emptyBlock}>
                  <Text style={styles.emptyText}>
                    No recent activity yet
                  </Text>
                </View>
              ) : (
                activities.map((activity, index) => (
                  <Pressable
                    key={activity.id}
                    disabled={!activity.route}
                    onPress={() => {
                      if (!activity.isRead) {
                        void markNotificationRead(activity.id);
                      }
                      if (activity.route) {
                        router.push(activity.route as any);
                      }
                    }}
                    accessibilityRole={activity.route ? 'button' : undefined}
                    style={({ pressed }) => pressed && styles.pressed}
                  >
                    {/*
                      IMPORTANT: the horizontal layout lives on this INNER View.
                      flexDirection inside a Pressable style callback is dropped
                      by the Fabric renderer, which stacked the icon / title /
                      subtitle / time / chevron in a column.
                    */}
                    <View
                      style={[
                        styles.activityRow,
                        index < activities.length - 1 &&
                          styles.activityDivider,
                      ]}
                    >
                      <View
                        style={[
                          styles.activityIcon,
                          {
                            backgroundColor: `${activity.iconColor}14`,
                          },
                        ]}
                      >
                        <Ionicons
                          name={ACTIVITY_ICONS[activity.type]}
                          size={18}
                          color={activity.iconColor}
                        />
                      </View>

                      <View style={styles.activityCopy}>
                        <Text
                          style={styles.activityTitle}
                          numberOfLines={1}
                        >
                          {activity.title}
                        </Text>

                        <Text
                          style={styles.activitySubtitle}
                          numberOfLines={1}
                        >
                          {activity.subtitle}
                        </Text>
                      </View>

                      <Text style={styles.activityTime}>
                        {activity.timestamp}
                      </Text>

                      {activity.route ? (
                        <Ionicons
                          name="chevron-forward"
                          size={14}
                          color="#6B7FA3"
                        />
                      ) : null}
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          </View>

          {/* =================================================
              LATEST MESSAGES
          ================================================= */}

          <View style={styles.messagesSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitleInline}>
                Latest Messages
              </Text>

              <Pressable
                hitSlop={8}
                onPress={() =>
                  router.push('/(landlord)/messages' as any)
                }
              >
                <Text style={styles.seeAll}>See All</Text>
              </Pressable>
            </View>

            <View style={styles.messageList}>
              {recentMessages.length === 0 ? (
                <View style={[styles.messageCard, styles.emptyBlock]}>
                  <Text style={styles.emptyText}>
                    No messages yet
                  </Text>
                </View>
              ) : (
                recentMessages.map((msg) => (
                  <Pressable
                    key={msg.id}
                    onPress={() =>
                      router.push(
                        `/(landlord)/messages/${msg.id}` as any
                      )
                    }
                    style={({ pressed }) => pressed && styles.pressed}
                  >
                    {/* Layout lives on the INNER View (Fabric drops flexDirection in Pressable style callbacks). */}
                    <View style={styles.messageCard}>
                      <View style={styles.messageAvatarWrap}>
                        {msg.avatarUrl ? (
                          <Image
                            source={{ uri: msg.avatarUrl }}
                            style={styles.messageAvatar}
                          />
                        ) : (
                          <View
                            style={[
                              styles.messageAvatar,
                              styles.messageAvatarFallback,
                            ]}
                          >
                            <Text style={styles.messageAvatarInitials}>
                              {msg.initials}
                            </Text>
                          </View>
                        )}

                        {msg.isOnline ? (
                          <View style={styles.onlineDot} />
                        ) : null}
                      </View>

                      <View style={styles.messageCopy}>
                        <View style={styles.messageTop}>
                          <Text
                            style={[
                              styles.messageName,
                              !!msg.unreadCount && styles.messageNameUnread,
                            ]}
                            numberOfLines={1}
                          >
                            {msg.sender}
                          </Text>

                          <Text style={styles.messageTime}>
                            {msg.time}
                          </Text>
                        </View>

                        <View style={styles.messageBottom}>
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.messagePreview,
                              !!msg.unreadCount &&
                                styles.messagePreviewUnread,
                            ]}
                          >
                            {msg.preview}
                          </Text>

                          {msg.unreadCount ? (
                            <View style={styles.unreadBadge}>
                              <Text style={styles.unreadBadgeText}>
                                {msg.unreadCount > 9
                                  ? '9+'
                                  : msg.unreadCount}
                              </Text>
                            </View>
                          ) : null}
                        </View>
                      </View>
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  /*
  |--------------------------------------------------------------------------
  | Scroll
  |--------------------------------------------------------------------------
  */

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 122,
  },

  /*
  |--------------------------------------------------------------------------
  | Header
  |--------------------------------------------------------------------------
  */

  header: {
    minHeight: 102,

    paddingHorizontal: 20,
    paddingBottom: 12,

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerIdentity: {
    flex: 1,

    minWidth: 0,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 12,

    marginRight: 12,
  },

  headerAvatar: {
    width: 42,
    height: 42,

    borderRadius: 21,
  },

  headerAvatarFallback: {
    backgroundColor: '#275DAD',

    alignItems: 'center',
    justifyContent: 'center',
  },

  headerAvatarInitials: {
    fontFamily: 'Inter_700Bold',

    fontSize: 15,
    lineHeight: 20,

    color: '#FFFFFF',
  },

  headerText: {
    flex: 1,

    minWidth: 0,

    height: 36,

    justifyContent: 'center',
  },

  companyName: {
    fontFamily: 'Inter_500Medium',

    fontSize: 12,
    lineHeight: 16,

    color: '#6B7FA3',
  },

  headerGreeting: {
    fontFamily: 'Inter_700Bold',

    fontSize: 14,
    lineHeight: 20,

    color: '#1A2A3A',
  },

  notificationButton: {
    width: 40,
    height: 40,

    borderRadius: 20,

    backgroundColor: 'rgba(255,255,255,0.65)',

    borderWidth: 1,

    borderColor: 'rgba(22,59,115,0.10)',

    justifyContent: 'center',
    alignItems: 'center',

    position: 'relative',
  },

  notificationDot: {
    position: 'absolute',

    width: 10,
    height: 10,

    borderRadius: 5,

    right: 6,
    top: 6,

    backgroundColor: '#EF4444',

    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  /*
  |--------------------------------------------------------------------------
  | Main
  |--------------------------------------------------------------------------
  */

  mainContent: {
    paddingHorizontal: 20,
  },

  /*
  |--------------------------------------------------------------------------
  | Hero
  |--------------------------------------------------------------------------
  */

  heroCard: {
    height: 345,

    borderRadius: 16,

    padding: 20,

    overflow: 'hidden',

    shadowColor: '#163B73',

    shadowOffset: {
      width: 0,
      height: 12,
    },

    shadowOpacity: 0.35,
    shadowRadius: 40,

    elevation: 12,
  },

  heroCircleOne: {
    position: 'absolute',

    width: 160,
    height: 160,

    borderRadius: 80,

    right: -48,
    top: -48,

    backgroundColor: 'rgba(255,255,255,0.10)',
  },

  heroCircleTwo: {
    position: 'absolute',

    width: 96,
    height: 96,

    borderRadius: 48,

    right: 40,
    bottom: -29,

    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  heroSubtitle: {
    fontFamily: 'Inter_500Medium',

    fontSize: 12,
    lineHeight: 16,

    color: 'rgba(255,255,255,0.70)',
  },

  heroTitle: {
    marginTop: 4,

    fontFamily: 'Inter_700Bold',

    fontSize: 20,
    lineHeight: 28,

    color: '#FFFFFF',
  },

  statsGrid: {
    marginTop: 16,

    flexDirection: 'row',
    flexWrap: 'wrap',

    columnGap: 12,
    rowGap: 12,
  },

  statCard: {
    height: 75,

    borderRadius: 20,

    padding: 12,

    backgroundColor: 'rgba(255,255,255,0.15)',
  },

  statLabel: {
    fontFamily: 'Inter_500Medium',

    fontSize: 10,
    lineHeight: 15,

    letterSpacing: 0.25,

    textTransform: 'uppercase',

    color: 'rgba(255,255,255,0.60)',
  },

  statValue: {
    marginTop: 4,

    fontFamily: 'Inter_700Bold',

    fontSize: 24,
    lineHeight: 32,

    color: '#FFFFFF',
  },

  revenueCard: {
    minHeight: 67,

    marginTop: 12,

    padding: 12,

    borderRadius: 20,

    backgroundColor: 'rgba(255,255,255,0.15)',

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',
  },

  revenueLabel: {
    fontFamily: 'Inter_500Medium',

    fontSize: 10,
    lineHeight: 15,

    letterSpacing: 0.25,

    textTransform: 'uppercase',

    color: 'rgba(255,255,255,0.60)',
  },

  revenueValue: {
    fontFamily: 'Inter_700Bold',

    fontSize: 20,
    lineHeight: 28,

    color: '#FFFFFF',
  },

  revenueTrend: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 4,
  },

  revenueTrendText: {
    fontFamily: 'Inter_600SemiBold',

    fontSize: 12,
    lineHeight: 16,

    color: 'rgba(255,255,255,0.80)',
  },

  /*
  |--------------------------------------------------------------------------
  | Common section
  |--------------------------------------------------------------------------
  */

  sectionTitle: {
    fontFamily: 'Inter_700Bold',

    fontSize: 14,
    lineHeight: 20,

    paddingBottom: 12,

    color: '#1A2A3A',
  },

  /*
  |--------------------------------------------------------------------------
  | Activity
  |--------------------------------------------------------------------------
  */

  activitySection: {
    paddingTop: 20,
  },

  activityCard: {
    marginTop: 0,

    borderRadius: 16,

    overflow: 'hidden',

    backgroundColor: '#FFFFFF',

    borderWidth: 1,

    borderColor: 'rgba(22,59,115,0.10)',

    shadowColor: '#163B73',

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.12,
    shadowRadius: 32,

    elevation: 5,
  },

  activityRow: {
    minHeight: 69,

    paddingHorizontal: 14,
    paddingVertical: 12,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 12,
  },

  activityDivider: {
    borderBottomWidth: 1,

    borderBottomColor: 'rgba(22,59,115,0.10)',
  },

  activityIcon: {
    width: 40,
    height: 40,

    flexShrink: 0,

    borderRadius: 20,

    alignItems: 'center',
    justifyContent: 'center',
  },

  activityCopy: {
    flex: 1,

    minWidth: 0,
  },

  activityTitle: {
    fontFamily: 'Inter_600SemiBold',

    fontSize: 14,
    lineHeight: 20,

    color: '#1A2A3A',
  },

  activitySubtitle: {
    fontFamily: 'Inter_400Regular',

    fontSize: 12,
    lineHeight: 16,

    color: '#6B7FA3',
  },

  activityTime: {
    fontFamily: 'Inter_400Regular',

    fontSize: 10,
    lineHeight: 15,

    flexShrink: 0,

    color: '#6B7FA3',
  },

  /*
  |--------------------------------------------------------------------------
  | Messages
  |--------------------------------------------------------------------------
  */

  messagesSection: {
    paddingTop: 20,
  },

  messageList: {
    marginTop: 0,
    marginBottom: 10,

    gap: 12,
  },

  messageCard: {
    minHeight: 74,

    padding: 15,

    borderRadius: 16,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,

    borderColor: 'rgba(255,255,255,0.60)',

    flexDirection: 'row',

    alignItems: 'center',

    gap: 12,

    shadowColor: '#163B73',

    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.12,
    shadowRadius: 32,

    elevation: 5,
  },

  secondMessageCard: {
    minHeight: 74,
  },

  messageAvatarWrap: {
    width: 44,
    height: 44,

    position: 'relative',
  },

  messageAvatar: {
    width: 44,
    height: 44,

    borderRadius: 22,
  },

  emptyMessageAvatar: {
    width: 44,
    height: 44,

    borderRadius: 22,

    backgroundColor: 'rgba(22,59,115,0.04)',
  },

  onlineDot: {
    position: 'absolute',

    width: 12,
    height: 12,

    right: 0,
    bottom: 0,

    borderRadius: 6,

    backgroundColor: '#22C55E',

    borderWidth: 2,

    borderColor: '#FFFFFF',
  },

  messageCopy: {
    flex: 1,

    minWidth: 0,
  },

  messageTop: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  messageName: {
    flexShrink: 1,

    fontFamily: 'Inter_600SemiBold',

    fontSize: 14,
    lineHeight: 20,

    color: '#1A2A3A',
  },

  messageTime: {
    fontFamily: 'Inter_400Regular',

    fontSize: 10,
    lineHeight: 15,

    color: '#6B7FA3',
  },

  messagePreview: {
    marginTop: 0,

    fontFamily: 'Inter_400Regular',

    fontSize: 12,
    lineHeight: 16,

    color: '#6B7FA3',
  },

  messageAvatarFallback: {
    backgroundColor: '#275DAD',

    alignItems: 'center',
    justifyContent: 'center',
  },

  messageAvatarInitials: {
    fontFamily: 'Inter_700Bold',

    fontSize: 15,
    lineHeight: 20,

    color: '#FFFFFF',
  },

  messageNameUnread: {
    fontFamily: 'Inter_700Bold',
  },

  messageBottom: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 8,
  },

  messagePreviewUnread: {
    flex: 1,

    color: '#1A2A3A',
  },

  unreadBadge: {
    minWidth: 18,
    height: 18,

    borderRadius: 9,

    paddingHorizontal: 5,

    backgroundColor: '#163B73',

    alignItems: 'center',
    justifyContent: 'center',
  },

  unreadBadgeText: {
    fontFamily: 'Inter_700Bold',

    fontSize: 10,

    color: '#FFFFFF',
  },

  sectionHeaderRow: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    paddingBottom: 12,
  },

  sectionTitleInline: {
    fontFamily: 'Inter_700Bold',

    fontSize: 14,
    lineHeight: 20,

    color: '#1A2A3A',
  },

  seeAll: {
    fontFamily: 'Inter_600SemiBold',

    fontSize: 12,
    lineHeight: 16,

    color: '#275DAD',
  },

  emptyBlock: {
    alignItems: 'center',
    justifyContent: 'center',

    paddingVertical: 24,
  },

  emptyText: {
    fontFamily: 'Inter_400Regular',

    fontSize: 12,
    lineHeight: 16,

    color: '#6B7FA3',
  },

  pressed: {
    opacity: 0.72,
  },
});
