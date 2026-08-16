import React from 'react';

import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  Tabs,
} from 'expo-router';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

type TabIconName =
  keyof typeof Ionicons.glyphMap;

interface VisibleTab {
  route: string;
  label: string;
  icon: TabIconName;
}

const VISIBLE_TABS:
  VisibleTab[] = [
    {
      route: 'index',
      label: 'Dashboard',
      icon: 'home-outline',
    },

    {
      route: 'resources',
      label: 'Resources',
      icon: 'cube-outline',
    },

    {
      route: 'messages',
      label: 'Messages',
      icon:
        'chatbubble-outline',
    },

    {
      route: 'profile',
      label: 'Profile',
      icon: 'person-outline',
    },
  ];

function PartnerTabBar({
  state,
  navigation,
}: any) {
  const {
    width,
  } = useWindowDimensions();

  const activeRoute =
    state.routes[state.index]?.name;

  const isMainTab =
    VISIBLE_TABS.some(
      (item) =>
        item.route === activeRoute
    );

  /*
   * Detail / creation / management
   * screens do not show the main
   * tab bar in Figma.
   */
  if (!isMainTab) {
    return null;
  }

  const barWidth =
    Math.min(
      361,
      width - 24
    );

  return (
    <View
      pointerEvents="box-none"
      style={
        styles.tabBarLayer
      }
    >
      <View
        style={[
          styles.tabBar,

          {
            width:
              barWidth,
          },
        ]}
      >
        {VISIBLE_TABS.map(
          (item) => {
            const routeIndex =
              state.routes.findIndex(
                (route: any) =>
                  route.name ===
                  item.route
              );

            const focused =
              activeRoute ===
              item.route;

            const handlePress =
              () => {
                if (
                  routeIndex === -1
                ) {
                  return;
                }

                const route =
                  state.routes[
                    routeIndex
                  ];

                const event =
                  navigation.emit({
                    type: 'tabPress',
                    target:
                      route.key,
                    canPreventDefault:
                      true,
                  });

                if (
                  !focused &&
                  !event.defaultPrevented
                ) {
                  navigation.navigate(
                    route.name
                  );
                }
              };

            return (
              <Pressable
                key={item.route}
                onPress={
                  handlePress
                }
                style={({ pressed }) => [
                  styles.tabButton,

                  pressed &&
                    styles.pressed,
                ]}
              >
                <Ionicons
                  name={
                    item.icon
                  }
                  size={22}
                  color={
                    focused
                      ? '#163B73'
                      : '#99A1AF'
                  }
                />

                <Text
                  style={[
                    styles.tabLabel,

                    {
                      color:
                        focused
                          ? '#163B73'
                          : '#99A1AF',
                    },
                  ]}
                >
                  {item.label}
                </Text>

                {focused ? (
                  <LinearGradient
                    colors={[
                      '#163B73',
                      '#275DAD',
                    ]}
                    start={{
                      x: 0,
                      y: 0.5,
                    }}
                    end={{
                      x: 1,
                      y: 0.5,
                    }}
                    style={
                      styles.activeIndicator
                    }
                  />
                ) : (
                  <View
                    style={
                      styles.indicatorSpacer
                    }
                  />
                )}
              </Pressable>
            );
          }
        )}
      </View>
    </View>
  );
}

export default function PartnerLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          display: 'none',
        },
      }}

      tabBar={(props) => (
        <PartnerTabBar
          {...props}
        />
      )}
    >
      {/* ===============================
          MAIN FIGMA TABS
      =============================== */}

      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
        }}
      />

      <Tabs.Screen
        name="resources"
        options={{
          title: 'Resources',
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />

      {/* ===============================
          HIDDEN FIGMA FLOWS
      =============================== */}

      <Tabs.Screen
        name="events"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="installation"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="jobs"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="reports"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="create-event"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="create-resource"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="create-job"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles =
  StyleSheet.create({
    tabBarLayer: {
      position: 'absolute',

      left: 0,
      right: 0,
      bottom: 8.7,

      alignItems: 'center',

      zIndex: 100,
    },

    tabBar: {
      height: 81.3,

      borderRadius: 28,

      backgroundColor:
        'rgba(255,255,255,0.70)',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.80)',

      flexDirection: 'row',

      alignItems: 'center',
      justifyContent:
        'space-around',

      paddingHorizontal: 10,

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.08,
      shadowRadius: 32,

      elevation: 12,
    },

    tabButton: {
      minWidth: 64,

      height: 55,

      paddingHorizontal: 6,
      paddingVertical: 4,

      borderRadius: 16,

      alignItems: 'center',
      justifyContent:
        'flex-start',

      gap: 4,
    },

    tabLabel: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 10,
      lineHeight: 15,

      textAlign: 'center',
    },

    activeIndicator: {
      width: 16,
      height: 2,

      borderRadius: 999,
    },

    indicatorSpacer: {
      width: 16,
      height: 2,
    },

    pressed: {
      opacity: 0.65,
    },
  });