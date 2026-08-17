// app/(landlord)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../../src/shared/theme';

export default function LandlordLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // SAME TAB DESIGN AS MILITARY
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,

          elevation: 20,

          shadowColor: colors.primary,
          shadowOffset: {
            width: 0,
            height: -4,
          },
          shadowOpacity: 0.08,
          shadowRadius: 16,

          height: 80,

          paddingBottom: 16,
          paddingTop: 8,

          borderRadius: 24,

          marginHorizontal: 16,
          marginBottom: 16,

          position: 'absolute' as const,
        },

        tabBarActiveTintColor:
          colors.primary,

        tabBarInactiveTintColor:
          colors.textMuted,

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      {/* =========================
          VISIBLE TABS
      ========================= */}

      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="properties"
        options={{
          title: 'Properties',

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="business-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="chatbubble-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',

          tabBarIcon: ({
            color,
            size,
          }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* =========================
          HIDDEN ROUTES
      ========================= */}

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
    tabBarStyle: {
      display: 'none',
    },
  }}
/>

      <Tabs.Screen
        name="add-property"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },  // ← hides tab bar on this screen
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