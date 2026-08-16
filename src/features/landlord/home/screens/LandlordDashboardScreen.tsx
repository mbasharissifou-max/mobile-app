import React from 'react';

import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useRouter,
} from 'expo-router';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

/*
|--------------------------------------------------------------------------
| Exact Figma image asset
|--------------------------------------------------------------------------
|
| This is the actual avatar returned
| from the HouseOPS Figma file.
|
*/

const JOHN_AVATAR =
  'https://www.figma.com/api/mcp/asset/035c95cf-0c82-40ad-952b-7c26be3f85be.png';

const MARCUS_AVATAR =
  'https://www.figma.com/api/mcp/asset/62b5b0e5-578d-4a11-9329-721112a4866b.png';

/*
|--------------------------------------------------------------------------
| Types
|--------------------------------------------------------------------------
*/

type IconName =
  keyof typeof Ionicons.glyphMap;

interface StatItem {
  id: string;
  label: string;
  value: string;
}

interface QuickAction {
  id: string;
  label: string;
  icon: IconName;
  iconColor: string;
  iconBackground: string;
  route: string;
}

interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  icon: IconName;
  iconColor: string;
  iconBackground: string;
}

/*
|--------------------------------------------------------------------------
| Exact Figma display data
|--------------------------------------------------------------------------
*/

const STATS: StatItem[] = [
  {
    id: 'total',
    label: 'Total',
    value: '3',
  },
  {
    id: 'occupied',
    label: 'Occupied',
    value: '1',
  },
  {
    id: 'vacant',
    label: 'Vacant',
    value: '1',
  },
  {
    id: 'pending',
    label: 'Pending',
    value: '1',
  },
];

const QUICK_ACTIONS:
  QuickAction[] = [
    {
      id: 'add-property',
      label: 'Add Property',
      icon: 'add-outline',
      iconColor: '#163B73',
      iconBackground:
        'rgba(22,59,115,0.09)',
      route:
        '/(landlord)/add-property',
    },

    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'analytics-outline',
      iconColor: '#22C55E',
      iconBackground:
        'rgba(34,197,94,0.09)',
      route:
        '/(landlord)/analytics',
    },

    {
      id: 'inquiries',
      label: 'Inquiries',
      icon:
        'chatbox-outline',
      iconColor: '#0891B2',
      iconBackground:
        'rgba(8,145,178,0.09)',
      route:
        '/(landlord)/inquiries',
    },
  ];

const ACTIVITIES:
  ActivityItem[] = [
    {
      id: 'approved',
      title:
        'Property Approved',
      subtitle:
        'Sunset Ridge Apartments',
      time: '2h ago',
      icon:
        'checkmark-circle-outline',
      iconColor: '#22C55E',
      iconBackground:
        'rgba(34,197,94,0.08)',
    },

    {
      id: 'inquiry',
      title: 'New Inquiry',
      subtitle:
        'From Sgt. Marcus Williams',
      time: '3h ago',
      icon:
        'chatbox-outline',
      iconColor: '#275DAD',
      iconBackground:
        'rgba(39,93,173,0.08)',
    },

    {
      id: 'viewed',
      title:
        'Property Viewed',
      subtitle:
        'Harbor View Studio • 12 views',
      time: '5h ago',
      icon:
        'eye-outline',
      iconColor: '#F59E0B',
      iconBackground:
        'rgba(245,158,11,0.08)',
    },

    {
      id: 'verified',
      title:
        'Verification Done',
      subtitle:
        'Identity verified successfully',
      time: '1d ago',
      icon:
        'shield-outline',
      iconColor: '#22C55E',
      iconBackground:
        'rgba(34,197,94,0.08)',
    },
  ];

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

export default function LandlordDashboardScreen() {
  const router =
    useRouter();

  const insets =
    useSafeAreaInsets();

  const {
    width,
  } = useWindowDimensions();

  /*
   * Figma base artboard is 393px.
   * Do not stretch the design beyond it.
   */
  const screenWidth =
    Math.min(
      width,
      393
    );

  const contentWidth =
    screenWidth - 40;

  const statWidth =
    (contentWidth - 12) / 2;

  const quickActionWidth =
    (contentWidth - 24) / 3;

  const headerTop =
    Math.max(
      insets.top,
      48
    );

  return (
    <View style={styles.root}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <LinearGradient
        colors={[
          '#FAFBFC',
          '#F0F6FF',
          '#F5F8FC',
        ]}
        locations={[
          0.085,
          0.5,
          0.915,
        ]}
        start={{
          x: 0.12,
          y: 0.08,
        }}
        end={{
          x: 0.88,
          y: 0.92,
        }}
        style={[
          styles.screen,
          {
            width:
              screenWidth,
          },
        ]}
      >
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.scrollContent
          }
        >
          {/* =====================================================
              HEADER
          ===================================================== */}

          <View
            style={[
              styles.header,
              {
                paddingTop:
                  headerTop,
              },
            ]}
          >
            <View
              style={
                styles.headerIdentity
              }
            >
              <Image
                source={{
                  uri:
                    JOHN_AVATAR,
                }}
                style={
                  styles.headerAvatar
                }
              />

              <View
                style={
                  styles.headerText
                }
              >
                <Text
                  style={
                    styles.companyName
                  }
                >
                  Mitchell Properties LLC
                </Text>

                <Text
                  style={
                    styles.headerGreeting
                  }
                >
                  Good morning, John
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

                pressed &&
                  styles.pressed,
              ]}
            >
              <Ionicons
                name="notifications-outline"
                size={18}
                color="#163B73"
              />

              <View
                style={
                  styles.notificationDot
                }
              />
            </Pressable>
          </View>

          {/* =====================================================
              MAIN CONTENT
          ===================================================== */}

          <View
            style={
              styles.mainContent
            }
          >
            {/* =================================================
                HERO
            ================================================= */}

            <LinearGradient
              colors={[
                '#163B73',
                '#275DAD',
              ]}
              start={{
                x: 0.08,
                y: 0.05,
              }}
              end={{
                x: 0.92,
                y: 0.95,
              }}
              style={
                styles.heroCard
              }
            >
              {/* Decorative Figma circles */}

              <View
                pointerEvents="none"
                style={
                  styles.heroCircleOne
                }
              />

              <View
                pointerEvents="none"
                style={
                  styles.heroCircleTwo
                }
              />

              <Text
                style={
                  styles.heroSubtitle
                }
              >
                Manage your properties efficiently.
              </Text>

              <Text
                style={
                  styles.heroTitle
                }
              >
                Hello John 👋
              </Text>

              <View
                style={
                  styles.statsGrid
                }
              >
                {STATS.map(
                  (
                    item
                  ) => (
                    <View
                      key={
                        item.id
                      }
                      style={[
                        styles.statCard,

                        {
                          width:
                            statWidth -
                            20,
                        },
                      ]}
                    >
                      <Text
                        style={
                          styles.statLabel
                        }
                      >
                        {
                          item.label
                        }
                      </Text>

                      <Text
                        style={
                          styles.statValue
                        }
                      >
                        {
                          item.value
                        }
                      </Text>
                    </View>
                  )
                )}
              </View>

              <View
                style={
                  styles.revenueCard
                }
              >
                <View>
                  <Text
                    style={
                      styles.revenueLabel
                    }
                  >
                    Monthly Revenue
                  </Text>

                  <Text
                    style={
                      styles.revenueValue
                    }
                  >
                    $5,450
                  </Text>
                </View>

                <View
                  style={
                    styles.revenueTrend
                  }
                >
                  <Ionicons
                    name="trending-up"
                    size={14}
                    color="rgba(255,255,255,0.80)"
                  />

                  <Text
                    style={
                      styles.revenueTrendText
                    }
                  >
                    +12.4%
                  </Text>
                </View>
              </View>
            </LinearGradient>

            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <View
              style={
                styles.section
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Quick Actions
              </Text>

              <View
                style={
                  styles.quickActions
                }
              >
                {QUICK_ACTIONS.map(
                  (
                    action
                  ) => (
                    <Pressable
                      key={
                        action.id
                      }
                      onPress={() =>
                        router.push(
                          action.route as any
                        )
                      }
                      style={({
                        pressed,
                      }) => [
                        styles.quickActionCard,

                        {
                          width:
                            quickActionWidth,
                        },

                        pressed &&
                          styles.pressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.quickActionIcon,

                          {
                            backgroundColor:
                              action.iconBackground,
                          },
                        ]}
                      >
                        <Ionicons
                          name={
                            action.icon
                          }
                          size={
                            20
                          }
                          color={
                            action.iconColor
                          }
                        />
                      </View>

                      <Text
                        style={
                          styles.quickActionLabel
                        }
                      >
                        {
                          action.label
                        }
                      </Text>
                    </Pressable>
                  )
                )}
              </View>
            </View>

            {/* =================================================
                RECENT ACTIVITY
            ================================================= */}

            <View
              style={
                styles.activitySection
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Recent Activity
              </Text>

              <View
                style={
                  styles.activityCard
                }
              >
                {ACTIVITIES.map(
                  (
                    activity,
                    index
                  ) => (
                    <View
                      key={
                        activity.id
                      }
                      style={[
                        styles.activityRow,

                        index <
                          ACTIVITIES.length -
                            1 &&
                          styles.activityDivider,
                      ]}
                    >
                      <View
                        style={[
                          styles.activityIcon,

                          {
                            backgroundColor:
                              activity.iconBackground,
                          },
                        ]}
                      >
                        <Ionicons
                          name={
                            activity.icon
                          }
                          size={
                            18
                          }
                          color={
                            activity.iconColor
                          }
                        />
                      </View>

                      <View
                        style={
                          styles.activityCopy
                        }
                      >
                        <Text
                          style={
                            styles.activityTitle
                          }
                          numberOfLines={
                            1
                          }
                        >
                          {
                            activity.title
                          }
                        </Text>

                        <Text
                          style={
                            styles.activitySubtitle
                          }
                          numberOfLines={
                            1
                          }
                        >
                          {
                            activity.subtitle
                          }
                        </Text>
                      </View>

                      <Text
                        style={
                          styles.activityTime
                        }
                      >
                        {
                          activity.time
                        }
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* =================================================
                LATEST MESSAGES
            ================================================= */}

            <View
              style={
                styles.messagesSection
              }
            >
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Latest Messages
              </Text>

              {/*
               * Figma prototype wraps the
               * latest-message container and
               * navigates to Marcus' inquiry chat.
               */}

              <Pressable
                onPress={() =>
                  router.push(
                    '/(landlord)/inquiries/chat/conv-1' as any
                  )
                }
                style={({ pressed }) => [
                  styles.messageList,

                  pressed &&
                    styles.pressed,
                ]}
              >
                {/* Marcus */}

                <View
                  style={
                    styles.messageCard
                  }
                >
                  <View
                    style={
                      styles.messageAvatarWrap
                    }
                  >
                    <Image
                      source={{
                        uri:
                          MARCUS_AVATAR,
                      }}
                      style={
                        styles.messageAvatar
                      }
                    />

                    <View
                      style={
                        styles.onlineDot
                      }
                    />
                  </View>

                  <View
                    style={
                      styles.messageCopy
                    }
                  >
                    <View
                      style={
                        styles.messageTop
                      }
                    >
                      <Text
                        style={
                          styles.messageName
                        }
                      >
                        Sgt. Marcus Williams
                      </Text>

                      <Text
                        style={
                          styles.messageTime
                        }
                      >
                        2 hours ago
                      </Text>
                    </View>

                    <Text
                      numberOfLines={
                        1
                      }
                      style={
                        styles.messagePreview
                      }
                    >
                      Hello! I&apos;m relocating from Fort Hood with my family and...
                    </Text>
                  </View>
                </View>

                {/* Sarah */}

                <View
                  style={[
                    styles.messageCard,

                    styles.secondMessageCard,
                  ]}
                >
                  <View
                    style={
                      styles.messageAvatarWrap
                    }
                  >
                    {/*
                     * Figma has no image fill
                     * on Sarah's avatar in this
                     * dashboard state.
                     */}
                    <View
                      style={
                        styles.emptyMessageAvatar
                      }
                    />

                    <View
                      style={
                        styles.onlineDot
                      }
                    />
                  </View>

                  <View
                    style={
                      styles.messageCopy
                    }
                  >
                    <View
                      style={
                        styles.messageTop
                      }
                    >
                      <Text
                        style={
                          styles.messageName
                        }
                      >
                        Cpl. Sarah Chen
                      </Text>

                      <Text
                        style={
                          styles.messageTime
                        }
                      >
                        Yesterday
                      </Text>
                    </View>

                    <Text
                      numberOfLines={
                        1
                      }
                      style={
                        styles.messagePreview
                      }
                    >
                      We&apos;re a military family with one child, relocating...
                    </Text>
                  </View>
                </View>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles =
  StyleSheet.create({
    root: {
      flex: 1,

      alignItems: 'center',

      backgroundColor:
        '#FAFBFC',
    },

    screen: {
      flex: 1,

      maxWidth: 393,

      overflow: 'hidden',
    },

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
      justifyContent:
        'space-between',
    },

    headerIdentity: {
      flexDirection: 'row',

      alignItems: 'center',

      gap: 12,
    },

    headerAvatar: {
      width: 42,
      height: 42,

      borderRadius: 21,
    },

    headerText: {
      height: 36,

      justifyContent:
        'center',
    },

    companyName: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 12,
      lineHeight: 16,

      color: '#6B7FA3',
    },

    headerGreeting: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    notificationButton: {
      width: 40,
      height: 40,

      borderRadius: 20,

      backgroundColor:
        'rgba(255,255,255,0.65)',

      borderWidth: 1,

      borderColor:
        'rgba(22,59,115,0.10)',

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

      backgroundColor:
        '#EF4444',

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

      backgroundColor:
        'rgba(255,255,255,0.10)',
    },

    heroCircleTwo: {
      position: 'absolute',

      width: 96,
      height: 96,

      borderRadius: 48,

      right: 40,
      bottom: -29,

      backgroundColor:
        'rgba(255,255,255,0.05)',
    },

    heroSubtitle: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 12,
      lineHeight: 16,

      color:
        'rgba(255,255,255,0.70)',
    },

    heroTitle: {
      marginTop: 4,

      fontFamily:
        'Inter_700Bold',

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

      backgroundColor:
        'rgba(255,255,255,0.15)',
    },

    statLabel: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 10,
      lineHeight: 15,

      letterSpacing: 0.25,

      textTransform:
        'uppercase',

      color:
        'rgba(255,255,255,0.60)',
    },

    statValue: {
      marginTop: 4,

      fontFamily:
        'Inter_700Bold',

      fontSize: 24,
      lineHeight: 32,

      color: '#FFFFFF',
    },

    revenueCard: {
      minHeight: 67,

      marginTop: 12,

      padding: 12,

      borderRadius: 20,

      backgroundColor:
        'rgba(255,255,255,0.15)',

      flexDirection: 'row',

      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    revenueLabel: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 10,
      lineHeight: 15,

      letterSpacing: 0.25,

      textTransform:
        'uppercase',

      color:
        'rgba(255,255,255,0.60)',
    },

    revenueValue: {
      fontFamily:
        'Inter_700Bold',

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
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 12,
      lineHeight: 16,

      color:
        'rgba(255,255,255,0.80)',
    },

    /*
    |--------------------------------------------------------------------------
    | Common section
    |--------------------------------------------------------------------------
    */

    section: {
      paddingTop: 20,
    },

    sectionTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    /*
    |--------------------------------------------------------------------------
    | Quick actions
    |--------------------------------------------------------------------------
    */

    quickActions: {
      marginTop: 12,

      flexDirection: 'row',

      gap: 12,
    },

    quickActionCard: {
      height: 111,

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.85)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.60)',

      padding: 13,

      alignItems: 'center',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.12,
      shadowRadius: 32,

      elevation: 5,
    },

    quickActionIcon: {
      width: 44,
      height: 44,

      borderRadius: 20,

      justifyContent: 'center',
      alignItems: 'center',
    },

    quickActionLabel: {
      marginTop: 8,

      fontFamily:
        'Inter_600SemiBold',

      fontSize: 11,
      lineHeight: 16.5,

      textAlign: 'center',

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
      marginTop: 12,

      borderRadius: 16,

      overflow: 'hidden',

      backgroundColor:
        'rgba(255,255,255,0.85)',

      borderWidth: 1,

      borderColor:
        'rgba(22,59,115,0.10)',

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
      height: 69,

      paddingHorizontal: 14,

      flexDirection: 'row',

      alignItems: 'center',

      gap: 12,
    },

    activityDivider: {
      borderBottomWidth: 1,

      borderBottomColor:
        'rgba(22,59,115,0.10)',
    },

    activityIcon: {
      width: 40,
      height: 40,

      borderRadius: 20,

      alignItems: 'center',
      justifyContent: 'center',
    },

    activityCopy: {
      flex: 1,

      minWidth: 0,
    },

    activityTitle: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    activitySubtitle: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 12,
      lineHeight: 16,

      color: '#6B7FA3',
    },

    activityTime: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 10,
      lineHeight: 15,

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
      marginTop: 12,

      gap: 12,
    },

    messageCard: {
      minHeight: 74,

      padding: 15,

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.85)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.60)',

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

      backgroundColor:
        'rgba(22,59,115,0.04)',
    },

    onlineDot: {
      position: 'absolute',

      width: 12,
      height: 12,

      right: 0,
      bottom: 0,

      borderRadius: 6,

      backgroundColor:
        '#22C55E',

      borderWidth: 2,

      borderColor:
        '#FFFFFF',
    },

    messageCopy: {
      flex: 1,

      minWidth: 0,
    },

    messageTop: {
      flexDirection: 'row',

      justifyContent:
        'space-between',

      alignItems: 'center',
    },

    messageName: {
      flexShrink: 1,

      fontFamily:
        'Inter_600SemiBold',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    messageTime: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 10,
      lineHeight: 15,

      color: '#6B7FA3',
    },

    messagePreview: {
      marginTop: 0,

      fontFamily:
        'Inter_400Regular',

      fontSize: 12,
      lineHeight: 16,

      color: '#6B7FA3',
    },

    pressed: {
      opacity: 0.72,
    },
  });