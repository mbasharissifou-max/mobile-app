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
  activeIcon: TabIconName;
}

const VISIBLE_TABS: VisibleTab[] = [
  {
    route: 'index',
    label: 'Home',
    icon: 'home-outline',
    activeIcon: 'home-outline',
  },
  {
    route: 'properties',
    label: 'Properties',
    icon: 'business-outline',
    activeIcon: 'business-outline',
  },
  {
    route: 'messages',
    label: 'Messages',
    icon: 'chatbubble-outline',
    activeIcon: 'chatbubble-outline',
  },
  {
    route: 'profile',
    label: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person-outline',
  },
];

function LandlordTabBar({
  state,
  navigation,
}: any) {
  const {
    width,
  } = useWindowDimensions();

  const activeRoute =
    state.routes[state.index]?.name;

  /*
   * Figma does not show the main tab bar
   * on subflows such as:
   *
   * Add Property
   * Analytics
   * Inquiries
   * Notifications
   * Verification
   */
  const isMainTab =
    VISIBLE_TABS.some(
      (item) =>
        item.route === activeRoute
    );

  if (!isMainTab) {
    return null;
  }

  /*
   * Figma:
   * 393 screen
   * 361px floating navigation
   * approx 16px each side
   */
  const barWidth =
    Math.min(
      361,
      width - 24
    );

  return (
    <View
      pointerEvents="box-none"
      style={styles.tabBarLayer}
    >
      <View
        style={[
          styles.tabBar,
          {
            width: barWidth,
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

            const isFocused =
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
                  !isFocused &&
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
                    styles.tabPressed,
                ]}
              >
                <Ionicons
                  name={
                    isFocused
                      ? item.activeIcon
                      : item.icon
                  }
                  size={22}
                  color={
                    isFocused
                      ? '#163B73'
                      : '#99A1AF'
                  }
                />

                <Text
                  style={[
                    styles.tabLabel,

                    isFocused
                      ? styles.tabLabelActive
                      : styles.tabLabelInactive,
                  ]}
                >
                  {item.label}
                </Text>

                {isFocused ? (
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

export default function LandlordLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        /*
         * We render the exact
         * Figma floating bar ourselves.
         */
        tabBarStyle: {
          display: 'none',
        },
      }}

      tabBar={(props) => (
        <LandlordTabBar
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
          title: 'Home',
        }}
      />

      <Tabs.Screen
        name="properties"
        options={{
          title: 'Properties',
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
          HIDDEN FLOWS
      =============================== */}

      <Tabs.Screen
        name="inquiries"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="analytics"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="verification"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="add-property"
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
    </Tabs>
  );
}

const styles =
  StyleSheet.create({
    tabBarLayer: {
      position: 'absolute',

      left: 0,
      right: 0,
      bottom: 13.7,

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

      paddingHorizontal: 14,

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
      minWidth: 58,

      height: 55,

      paddingHorizontal: 6,
      paddingVertical: 4,

      borderRadius: 16,

      justifyContent:
        'flex-start',

      alignItems: 'center',

      gap: 4,
    },

    tabPressed: {
      opacity: 0.65,
    },

    tabLabel: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 10,
      lineHeight: 15,

      textAlign: 'center',
    },

    tabLabelActive: {
      color: '#163B73',
    },

    tabLabelInactive: {
      color: '#99A1AF',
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
  });