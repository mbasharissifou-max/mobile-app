// app/(partner)/_layout.tsx
import React from 'react';
import { Tabs, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/shared/theme';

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
// "resources" is a visible tab, so its static tabBarStyle only covers its
// own index/list screen — nested detail/edit routes need the check below.
// "events", "reports" are href:null folders whose detail routes also need it.
const HIDE_TAB_ON: string[] = [
  '/messages/',        // /(partner)/messages/[id] — chat detail screen
  '/events/',          // /(partner)/events/[id]
  '/reports/',         // /(partner)/reports/[id]
  '/resources/',       // /(partner)/resources/[id], /resources/edit/[id]
  '/profile/settings/', // /(partner)/profile/settings/* (faq, help-center, about, terms, privacy, security)
];

export default function PartnerLayout() {
  const pathname = usePathname();
  const shouldHide = HIDE_TAB_ON.some((seg) => pathname.includes(seg));

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: shouldHide ? { display: 'none' } : TAB_BAR_STYLE,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="resources"
        options={{
          title: 'Resources',
          tabBarIcon: ({ color, size }) => <Ionicons name="cube-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="messages"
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
      {/* Hidden routes — not tabs */}
      <Tabs.Screen name="events"           options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="jobs"             options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="reports"          options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="notifications"    options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="create-event"     options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="create-resource"  options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="create-job"       options={{ href: null, tabBarStyle: { display: 'none' } }} />
    </Tabs>
  );
}