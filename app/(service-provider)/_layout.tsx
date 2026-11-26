import React from 'react';
import { Tabs, usePathname, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

const TAB_BAR_STYLE = {
  backgroundColor: '#FFFFFF',
  borderTopWidth: 0,
  elevation: 20,
  shadowColor: '#163B73',
  shadowOffset: { width: 0, height: -4 },
  shadowOpacity: 0.08,
  shadowRadius: 16,
  height: 80,
  paddingBottom: 16,
  paddingTop: 8,
  borderRadius: 24,
  marginHorizontal: 16,
  marginBottom: 16,
  position: 'absolute' as const,
};

const HIDE_TAB_ON: string[] = [
  '/listings/create',
  '/messages/',
  '/notifications',
  '/announcements',
  '/payouts',
];

export default function ServiceProviderLayout() {
  const pathname = usePathname();
  const shouldHide = HIDE_TAB_ON.some((seg) => pathname.includes(seg));

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: shouldHide ? { display: 'none' } : TAB_BAR_STYLE,
        tabBarActiveTintColor: '#163B73',
        tabBarInactiveTintColor: colors.textMuted || '#94A3B8',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="listings"
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            router.navigate('/(service-provider)/listings' as any);
          },
        })}
        options={{
          title: 'Listings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pricetags-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        listeners={{
          tabPress: (e: any) => {
            e.preventDefault();
            router.navigate('/(service-provider)/messages' as any);
          },
        }}
        options={{
          title: 'Messages',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="announcements"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },
        }}
      />
      <Tabs.Screen
        name="payouts"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },
        }}
      />
    </Tabs>
  );
}
