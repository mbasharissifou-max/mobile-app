// app/(military)/_layout.tsx
import React from 'react';
import { Tabs, usePathname, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
const TAB_BAR_STYLE = {
  backgroundColor: '#FFFFFF',
  borderTopWidth: 0,
  elevation: 20,
  shadowColor: colors.primary,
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
// Any pathname that contains these segments = hide tab bar.
// Needed for DETAIL/SUB screens nested inside a folder that is itself
// a visible tab (static tabBarStyle on the Tabs.Screen only covers the
// index/list screen of that folder, not its nested dynamic routes).
const HIDE_TAB_ON: string[] = [
  '/messages/',
  '/pcs/new-task',
  '/pcs/',
  '/services/',
  '/profile/edit',
  '/profile/saved-properties',
  '/profile/settings/',
  '/profile/settings-hub',
  '/properties/',
];
export default function MilitaryLayout() {
  const pathname = usePathname();
  const shouldHide = HIDE_TAB_ON.some((seg) => pathname.includes(seg));
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarStyle: shouldHide ? { display: 'none' } : TAB_BAR_STYLE,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="(home)"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="pcs"
        options={{
          title: 'PCS',
          tabBarIcon: ({ color, size }) => <Ionicons name="business-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        listeners={{
          tabPress: (e: any) => {
            e.preventDefault();
            router.navigate('/(military)/messages' as any);
          },
        }}
        options={{
          title: 'Messages',
          tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
      {/* Hidden routes — not tabs. Static display:none covers their own
          index screen; HIDE_TAB_ON above covers any nested detail routes. */}
      <Tabs.Screen name="ai"            options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="notifications" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="utilities"     options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="jobs"          options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="bah"           options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="resources"     options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="events"        options={{ href: null, popToTopOnBlur: true, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="properties"    options={{ href: null, popToTopOnBlur: true, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="announcements" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="services"      options={{ href: null, popToTopOnBlur: true, tabBarStyle: { display: 'none' } }} />
    </Tabs>
  );
}