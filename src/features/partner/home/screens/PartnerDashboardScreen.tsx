import React from 'react';

import {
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

import {
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from '@expo-google-fonts/inter';

type IconName =
  keyof typeof Ionicons.glyphMap;

interface PartnerStat {
  id: string;
  value: string;
  label: string;
  icon: IconName;
  iconColor: string;
  iconBackground: string;
}

interface QuickAction {
  id: string;
  label: string;
  icon: IconName;
  route: string;
}

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
}

interface ActivityItem {
  id: string;
  text: string;
  time: string;
  dotColor: string;
}

interface MessageItem {
  id: string;
  initials: string;
  name: string;
  preview: string;
  time: string;
  online?: boolean;
  unread?: number;
  route: string;
}

/*
|--------------------------------------------------------------------------
| Exact Figma dashboard data
|--------------------------------------------------------------------------
*/

const STATS:
  PartnerStat[] = [
    {
      id: 'families',
      value: '1,247',
      label:
        'Families Served',
      icon:
        'people-outline',
      iconColor: '#163B73',
      iconBackground:
        'rgba(22,59,115,0.09)',
    },

    {
      id: 'resources',
      value: '48',
      label:
        'Active Resources',
      icon:
        'cube-outline',
      iconColor: '#275DAD',
      iconBackground:
        'rgba(39,93,173,0.09)',
    },

    {
      id: 'events',
      value: '6',
      label:
        'Upcoming Events',
      icon:
        'calendar-outline',
      iconColor: '#F4C542',
      iconBackground:
        'rgba(244,197,66,0.09)',
    },

    {
      id: 'reports',
      value: '12',
      label:
        'Open Reports',
      icon: 'flag-outline',
      iconColor: '#EF4444',
      iconBackground:
        'rgba(239,68,68,0.09)',
    },

    {
      id: 'jobs',
      value: '23',
      label:
        'Published Jobs',
      icon:
        'briefcase-outline',
      iconColor: '#22C55E',
      iconBackground:
        'rgba(34,197,94,0.09)',
    },

    {
      id: 'messages',
      value: '8',
      label:
        'Unread Messages',
      icon:
        'chatbubble-outline',
      iconColor: '#F59E0B',
      iconBackground:
        'rgba(245,158,11,0.09)',
    },
  ];

const QUICK_ACTIONS:
  QuickAction[] = [
    {
      id: 'installation',
      label:
        'Installation Info',
      icon:
        'business-outline',
      route:
        '/(partner)/installation',
    },

    {
      id: 'events',
      label: 'Events',
      icon:
        'calendar-outline',
      route:
        '/(partner)/events',
    },

    {
      id: 'reports',
      label: 'Reports',
      icon: 'flag-outline',
      route:
        '/(partner)/reports',
    },

    {
      id: 'jobs',
      label: 'Job Mgmt.',
      icon:
        'briefcase-outline',
      route:
        '/(partner)/jobs',
    },
  ];

const SCHEDULE:
  ScheduleItem[] = [
    {
      id: '1',
      time: '10:00 AM',
      title:
        'Family Day Event Setup Review',
    },

    {
      id: '2',
      time: '2:00 PM',
      title:
        'Q3 Resource Submissions Review',
    },

    {
      id: '3',
      time: '4:30 PM',
      title:
        'Spouse Employment Workshop Planning',
    },
  ];

const ACTIVITIES:
  ActivityItem[] = [
    {
      id: '1',
      text:
        'New report submitted by Rodriguez Family',
      time:
        '2 min ago',
      dotColor: '#FB2C36',
    },

    {
      id: '2',
      text:
        'Job listing by Booz Allen approved',
      time:
        '1 hr ago',
      dotColor: '#00C950',
    },

    {
      id: '3',
      text:
        'PCS Orientation event published',
      time:
        '3 hrs ago',
      dotColor: '#51A2FF',
    },
  ];

const MESSAGES:
  MessageItem[] = [
    {
      id: 'pc-1',
      initials: 'RF',
      name:
        'Rodriguez Family',
      preview:
        'Thank you for the update!',
      time: '2m',
      online: true,
      unread: 3,
      route:
        '/(partner)/messages/pc-1',
    },

    {
      id: 'pc-2',
      initials: 'WS',
      name:
        'Williams, Sarah',
      preview:
        'When is the next PCS orientation?',
      time: '18m',
      online: true,
      unread: 1,
      route:
        '/(partner)/messages/pc-2',
    },

    {
      id: 'pc-3',
      initials: 'DM',
      name:
        'Davis, Michael',
      preview:
        'Got it, appreciate the quick response.',
      time: '1h',
      route:
        '/(partner)/messages/pc-3',
    },
  ];

/*
|--------------------------------------------------------------------------
| Screen
|--------------------------------------------------------------------------
*/

export default function PartnerDashboardScreen() {
  const router =
    useRouter();

  const insets =
    useSafeAreaInsets();

  const {
    width,
  } = useWindowDimensions();

  /*
   * Load the heavier Inter weights
   * locally so we do NOT touch the
   * global app/auth/military setup.
   */
  const [
    heavyFontsLoaded,
  ] = useFonts({
    Inter_800ExtraBold,
    Inter_900Black,
  });

  const screenWidth =
    Math.min(
      width,
      385
    );

  const contentWidth =
    screenWidth - 40;

  const gridCardWidth =
    (contentWidth - 16) / 3;

  const topPadding =
    Math.max(
      insets.top,
      54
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
          '#EEF5FC',
        ]}
        start={{
          x: 0.5,
          y: 0,
        }}
        end={{
          x: 0.5,
          y: 1,
        }}
        style={[
          styles.screen,

          {
            width:
              screenWidth,
          },
        ]}
      >
        {/* =====================================================
            SOFT FIGMA BACKGROUND GLOWS
        ===================================================== */}

        <View
          pointerEvents="none"
          style={
            styles.glowTop
          }
        />

        <View
          pointerEvents="none"
          style={
            styles.glowLeft
          }
        />

        <View
          pointerEvents="none"
          style={
            styles.glowGold
          }
        />

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.scrollContent
          }
        >
          {/* ===================================================
              IDENTITY HEADER
          =================================================== */}

          <View
            style={[
              styles.identityHeader,

              {
                paddingTop:
                  topPadding,
              },
            ]}
          >
            <LinearGradient
              colors={[
                '#163B73',
                '#275DAD',
              ]}
              start={{
                x: 0,
                y: 0,
              }}
              end={{
                x: 1,
                y: 1,
              }}
              style={
                styles.partnerAvatar
              }
            >
              <Text
                style={
                  styles.partnerAvatarText
                }
              >
                MT
              </Text>
            </LinearGradient>

            <View>
              <Text
                style={[
                  styles.baseName,

                  heavyFontsLoaded &&
                    styles.extraBold,
                ]}
              >
                Fort Liberty
              </Text>

              <Text
                style={
                  styles.partnerType
                }
              >
                Base Partner
              </Text>
            </View>
          </View>

          <View
            style={
              styles.dashboardContent
            }
          >
            {/* =================================================
                HERO
            ================================================= */}

            <View
              style={
                styles.heroGlass
              }
            >
              <LinearGradient
                colors={[
                  '#163B73',
                  '#275DAD',
                ]}
                start={{
                  x: 0,
                  y: 0,
                }}
                end={{
                  x: 1,
                  y: 1,
                }}
                style={
                  styles.hero
                }
              >
                <Text
                  style={[
                    styles.heroTitle,

                    heavyFontsLoaded &&
                      styles.blackFont,
                  ]}
                >
                  Good Morning 👋
                </Text>

                <Text
                  style={
                    styles.heroSubtitle
                  }
                >
                  Fort Liberty Base Partner
                </Text>

                <View
                  style={
                    styles.heroDateRow
                  }
                >
                  <Ionicons
                    name="location-outline"
                    size={11}
                    color="#BEDBFF"
                  />

                  <Text
                    style={
                      styles.heroDate
                    }
                  >
                    Saturday, July 19, 2026 · Fort Liberty, NC
                  </Text>
                </View>
              </LinearGradient>
            </View>

            {/* =================================================
                QUICK STATISTICS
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
                QUICK STATISTICS
              </Text>

              <View
                style={
                  styles.statGrid
                }
              >
                {STATS.map(
                  (
                    stat
                  ) => (
                    <View
                      key={
                        stat.id
                      }
                      style={[
                        styles.statCard,

                        {
                          width:
                            gridCardWidth,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.statIcon,

                          {
                            backgroundColor:
                              stat.iconBackground,
                          },
                        ]}
                      >
                        <Ionicons
                          name={
                            stat.icon
                          }
                          size={
                            15
                          }
                          color={
                            stat.iconColor
                          }
                        />
                      </View>

                      <Text
                        style={[
                          styles.statValue,

                          heavyFontsLoaded &&
                            styles.blackFont,
                        ]}
                      >
                        {
                          stat.value
                        }
                      </Text>

                      <Text
                        style={
                          styles.statLabel
                        }
                        numberOfLines={
                          1
                        }
                      >
                        {
                          stat.label
                        }
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>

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
                QUICK ACTIONS
              </Text>

              <View
                style={
                  styles.quickGrid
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
                        styles.quickCard,

                        {
                          width:
                            gridCardWidth,
                        },

                        pressed &&
                          styles.pressed,
                      ]}
                    >
                      <LinearGradient
                        colors={[
                          '#163B73',
                          '#275DAD',
                        ]}
                        start={{
                          x: 0,
                          y: 0,
                        }}
                        end={{
                          x: 1,
                          y: 1,
                        }}
                        style={
                          styles.quickIcon
                        }
                      >
                        <Ionicons
                          name={
                            action.icon
                          }
                          size={
                            19
                          }
                          color="#FFFFFF"
                        />
                      </LinearGradient>

                      <Text
                        style={
                          styles.quickLabel
                        }
                        numberOfLines={
                          1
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
                TODAY'S SCHEDULE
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
                TODAY&apos;S SCHEDULE
              </Text>

              <View
                style={
                  styles.listCard
                }
              >
                {SCHEDULE.map(
                  (
                    item,
                    index
                  ) => (
                    <View
                      key={
                        item.id
                      }
                      style={[
                        styles.scheduleRow,

                        index <
                          SCHEDULE.length -
                            1 &&
                          styles.rowDivider,
                      ]}
                    >
                      <View
                        style={
                          styles.scheduleTimeBox
                        }
                      >
                        <Text
                          style={
                            styles.scheduleTime
                          }
                        >
                          {
                            item.time
                          }
                        </Text>
                      </View>

                      <View
                        style={
                          styles.scheduleDivider
                        }
                      />

                      <Text
                        style={
                          styles.scheduleTitle
                        }
                      >
                        {
                          item.title
                        }
                      </Text>

                      <Ionicons
                        name="chevron-forward"
                        size={13}
                        color="#CBD5E1"
                      />
                    </View>
                  )
                )}
              </View>
            </View>

            {/* =================================================
                RECENT ACTIVITIES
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
                RECENT ACTIVITIES
              </Text>

              <View
                style={[
                  styles.listCard,
                  styles.activityCard,
                ]}
              >
                {ACTIVITIES.map(
                  (
                    item,
                    index
                  ) => (
                    <View
                      key={
                        item.id
                      }
                      style={[
                        styles.activityRow,

                        index <
                          ACTIVITIES.length -
                            1 &&
                          styles.rowDivider,
                      ]}
                    >
                      <View
                        style={[
                          styles.activityDot,

                          {
                            backgroundColor:
                              item.dotColor,
                          },
                        ]}
                      />

                      <Text
                        style={
                          styles.activityText
                        }
                        numberOfLines={
                          1
                        }
                      >
                        {
                          item.text
                        }
                      </Text>

                      <Text
                        style={
                          styles.activityTime
                        }
                      >
                        {
                          item.time
                        }
                      </Text>
                    </View>
                  )
                )}
              </View>
            </View>

            {/* =================================================
                RECENT MESSAGES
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
                RECENT MESSAGES
              </Text>

              <View
                style={[
                  styles.listCard,
                  styles.messagesCard,
                ]}
              >
                {MESSAGES.map(
                  (
                    message,
                    index
                  ) => (
                    <Pressable
                      key={
                        message.id
                      }
                      onPress={() =>
                        router.push(
                          message.route as any
                        )
                      }
                      style={({
                        pressed,
                      }) => [
                        styles.messageRow,

                        index <
                          MESSAGES.length -
                            1 &&
                          styles.rowDivider,

                        pressed &&
                          styles.pressed,
                      ]}
                    >
                      <View
                        style={
                          styles.messageAvatarWrap
                        }
                      >
                        <LinearGradient
                          colors={[
                            '#163B73',
                            '#275DAD',
                          ]}
                          start={{
                            x: 0,
                            y: 0,
                          }}
                          end={{
                            x: 1,
                            y: 1,
                          }}
                          style={
                            styles.messageAvatar
                          }
                        >
                          <Text
                            style={
                              styles.messageInitials
                            }
                          >
                            {
                              message.initials
                            }
                          </Text>
                        </LinearGradient>

                        {message.online ? (
                          <View
                            style={
                              styles.onlineDot
                            }
                          />
                        ) : null}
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
                            numberOfLines={
                              1
                            }
                            style={
                              styles.messageName
                            }
                          >
                            {
                              message.name
                            }
                          </Text>

                          <Text
                            style={
                              styles.messageTime
                            }
                          >
                            {
                              message.time
                            }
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
                          {
                            message.preview
                          }
                        </Text>
                      </View>

                      {message.unread ? (
                        <LinearGradient
                          colors={[
                            '#163B73',
                            '#275DAD',
                          ]}
                          style={
                            styles.unreadBadge
                          }
                        >
                          <Text
                            style={
                              styles.unreadText
                            }
                          >
                            {
                              message.unread
                            }
                          </Text>
                        </LinearGradient>
                      ) : null}
                    </Pressable>
                  )
                )}
              </View>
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

      maxWidth: 385,

      overflow: 'hidden',
    },

    scroll: {
      flex: 1,
    },

    scrollContent: {
      paddingBottom: 116,
    },

    /*
    |--------------------------------------------------------------------------
    | Background glows
    |--------------------------------------------------------------------------
    */

    glowTop: {
      position: 'absolute',

      width: 220,
      height: 220,

      right: -30,
      top: 80,

      borderRadius: 110,

      backgroundColor:
        'rgba(39,93,173,0.035)',
    },

    glowLeft: {
      position: 'absolute',

      width: 180,
      height: 180,

      left: -30,
      top: 444,

      borderRadius: 90,

      backgroundColor:
        'rgba(22,59,115,0.025)',
    },

    glowGold: {
      position: 'absolute',

      width: 140,
      height: 140,

      left: 108,
      top: 321,

      borderRadius: 70,

      backgroundColor:
        'rgba(244,197,66,0.025)',
    },

    /*
    |--------------------------------------------------------------------------
    | Identity
    |--------------------------------------------------------------------------
    */

    identityHeader: {
      minHeight: 114,

      paddingHorizontal: 20,
      paddingBottom: 12,

      flexDirection: 'row',

      alignItems: 'flex-end',

      gap: 12,
    },

    partnerAvatar: {
      width: 40,
      height: 40,

      borderRadius: 14,

      borderWidth: 2,

      borderColor:
        'rgba(255,255,255,0.40)',

      justifyContent: 'center',
      alignItems: 'center',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.3,
      shadowRadius: 6,

      elevation: 4,
    },

    partnerAvatarText: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 14,
      lineHeight: 21,

      color: '#FFFFFF',
    },

    baseName: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 13,
      lineHeight: 19.5,

      color: '#163B73',
    },

    partnerType: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 10,
      lineHeight: 15,

      color: '#64748B',
    },

    /*
    |--------------------------------------------------------------------------
    | Main
    |--------------------------------------------------------------------------
    */

    dashboardContent: {
      paddingHorizontal: 20,
    },

    /*
    |--------------------------------------------------------------------------
    | Hero
    |--------------------------------------------------------------------------
    */

    heroGlass: {
      width: '100%',

      borderRadius: 16,

      padding: 1,

      backgroundColor:
        'rgba(255,255,255,0.80)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.50)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.09,
      shadowRadius: 24,

      elevation: 5,
    },

    hero: {
      minHeight: 140,

      borderRadius: 16,

      padding: 20,
    },

    heroTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 22,
      lineHeight: 33,

      color: '#FFFFFF',
    },

    heroSubtitle: {
      marginTop: 0,

      fontFamily:
        'Inter_500Medium',

      fontSize: 14,
      lineHeight: 20,

      color: '#DBEAFE',
    },

    heroDateRow: {
      marginTop: 12,

      flexDirection: 'row',

      alignItems: 'center',

      gap: 6,
    },

    heroDate: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 11,
      lineHeight: 16.5,

      color: '#BEDBFF',
    },

    /*
    |--------------------------------------------------------------------------
    | Sections
    |--------------------------------------------------------------------------
    */

    section: {
      marginTop: 16,
    },

    sectionTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 12,
      lineHeight: 18,

      letterSpacing: 0.3,

      color: '#163B73',
    },

    /*
    |--------------------------------------------------------------------------
    | Stats
    |--------------------------------------------------------------------------
    */

    statGrid: {
      marginTop: 8,

      flexDirection: 'row',
      flexWrap: 'wrap',

      gap: 8,
    },

    statCard: {
      height: 108,

      padding: 13,

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.80)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.50)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.09,
      shadowRadius: 24,

      elevation: 4,
    },

    statIcon: {
      width: 32,
      height: 32,

      borderRadius: 20,

      justifyContent: 'center',
      alignItems: 'center',
    },

    statValue: {
      marginTop: 8,

      fontFamily:
        'Inter_700Bold',

      fontSize: 19,
      lineHeight: 28.5,

      color: '#163B73',
    },

    statLabel: {
      marginTop: 2,

      fontFamily:
        'Inter_400Regular',

      fontSize: 9,
      lineHeight: 11.25,

      color: '#62748E',
    },

    /*
    |--------------------------------------------------------------------------
    | Quick actions
    |--------------------------------------------------------------------------
    */

    quickGrid: {
      marginTop: 8,

      flexDirection: 'row',
      flexWrap: 'wrap',

      gap: 8,
    },

    quickCard: {
      height: 91,

      padding: 13,

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.80)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.50)',

      alignItems: 'center',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.09,
      shadowRadius: 24,

      elevation: 4,
    },

    quickIcon: {
      width: 44,
      height: 44,

      borderRadius: 16,

      justifyContent: 'center',
      alignItems: 'center',
    },

    quickLabel: {
      marginTop: 8,

      fontFamily:
        'Inter_600SemiBold',

      fontSize: 10,
      lineHeight: 12.5,

      textAlign: 'center',

      color: '#314158',
    },

    /*
    |--------------------------------------------------------------------------
    | Shared white list card
    |--------------------------------------------------------------------------
    */

    listCard: {
      marginTop: 8,

      borderRadius: 16,

      overflow: 'hidden',

      backgroundColor:
        'rgba(255,255,255,0.80)',

      borderWidth: 1,

      borderColor:
        'rgba(255,255,255,0.50)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.09,
      shadowRadius: 24,

      elevation: 4,
    },

    rowDivider: {
      borderBottomWidth: 1,

      borderBottomColor:
        'rgba(241,245,249,0.60)',
    },

    /*
    |--------------------------------------------------------------------------
    | Schedule
    |--------------------------------------------------------------------------
    */

    scheduleRow: {
      minHeight: 55.5,

      paddingHorizontal: 16,
      paddingVertical: 12,

      flexDirection: 'row',

      alignItems: 'center',

      gap: 12,
    },

    scheduleTimeBox: {
      width: 56,

      alignItems: 'center',
    },

    scheduleTime: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 10,
      lineHeight: 12.5,

      textAlign: 'center',

      color: '#163B73',
    },

    scheduleDivider: {
      width: 1,
      height: 28,

      backgroundColor:
        'rgba(22,59,115,0.15)',
    },

    scheduleTitle: {
      flex: 1,

      fontFamily:
        'Inter_500Medium',

      fontSize: 12,
      lineHeight: 18,

      color: '#314158',
    },

    /*
    |--------------------------------------------------------------------------
    | Activities
    |--------------------------------------------------------------------------
    */

    activityCard: {
      height: 130,
    },

    activityRow: {
      flex: 1,

      minHeight: 43,

      paddingHorizontal: 16,
      paddingVertical: 12,

      flexDirection: 'row',

      alignItems:
        'flex-start',

      gap: 12,
    },

    activityDot: {
      width: 8,
      height: 8,

      marginTop: 6,

      borderRadius: 4,
    },

    activityText: {
      flex: 1,

      fontFamily:
        'Inter_400Regular',

      fontSize: 12,
      lineHeight: 18,

      color: '#45556C',
    },

    activityTime: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 10,
      lineHeight: 15,

      color: '#90A1B9',
    },

    /*
    |--------------------------------------------------------------------------
    | Messages
    |--------------------------------------------------------------------------
    */

    messagesCard: {
      height: 190,
    },

    messageRow: {
      flex: 1,

      minHeight: 63,

      paddingHorizontal: 16,
      paddingVertical: 12,

      flexDirection: 'row',

      alignItems: 'center',

      gap: 12,
    },

    messageAvatarWrap: {
      width: 36,
      height: 36,

      position: 'relative',
    },

    messageAvatar: {
      width: 36,
      height: 36,

      borderRadius: 18,

      justifyContent: 'center',
      alignItems: 'center',
    },

    messageInitials: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 12,
      lineHeight: 16,

      color: '#FFFFFF',
    },

    onlineDot: {
      position: 'absolute',

      width: 12,
      height: 12,

      right: 0,
      bottom: 0,

      borderRadius: 6,

      backgroundColor:
        '#00C950',

      borderWidth: 2,
      borderColor: '#FFFFFF',
    },

    messageCopy: {
      flex: 1,

      minWidth: 0,
    },

    messageTop: {
      flexDirection: 'row',

      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    messageName: {
      flex: 1,

      fontFamily:
        'Inter_700Bold',

      fontSize: 13,
      lineHeight: 19.5,

      color: '#1D293D',
    },

    messageTime: {
      marginLeft: 6,

      fontFamily:
        'Inter_400Regular',

      fontSize: 10,
      lineHeight: 15,

      color: '#90A1B9',
    },

    messagePreview: {
      marginTop: 2,

      fontFamily:
        'Inter_400Regular',

      fontSize: 11,
      lineHeight: 16.5,

      color: '#62748E',
    },

    unreadBadge: {
      width: 20,
      height: 20,

      borderRadius: 10,

      alignItems: 'center',
      justifyContent: 'center',
    },

    unreadText: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 9,
      lineHeight: 13.5,

      color: '#FFFFFF',
    },

    /*
    |--------------------------------------------------------------------------
    | Local heavy fonts
    |--------------------------------------------------------------------------
    */

    extraBold: {
      fontFamily:
        'Inter_800ExtraBold',
    },

    blackFont: {
      fontFamily:
        'Inter_900Black',
    },

    pressed: {
      opacity: 0.7,
    },
  });