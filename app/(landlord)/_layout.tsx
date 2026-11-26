// app/(landlord)/_layout.tsx
import React from 'react';
import { Tabs, usePathname, router } from 'expo-router';
import { useGetMyVerificationQuery } from '../../src/features/landlord/verification/services/verificationApi';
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
// Chat screen: /(landlord)/messages/[id]
// Inquiry chat: /(landlord)/inquiries/chat/[id]
// Property detail: /(landlord)/properties/[id] — properties is a visible
// tab, so its own static tabBarStyle only covers the index/list screen;
// the [id] detail route needs the pathname check below.
// Settings sub-routes: /(landlord)/profile/settings/* (faq, help-center,
// about, terms, privacy, security) — nested under the profile tab.
const HIDE_TAB_ON: string[] = [
  '/messages/',
  '/inquiries/chat/',
  '/properties/',
  '/profile/settings/',
  '/profile/settings-hub',
  '/profile/edit',
];
export default function LandlordLayout() {
  const pathname = usePathname();
  const shouldHide = HIDE_TAB_ON.some((seg) => pathname.includes(seg));

  // Landlords whose verification is pending or was rejected can sign in, but
  // only see the verification screen (status, rejection reason, resubmit).
  // No record (older accounts) or a failed lookup never blocks anyone.
  const { data: verification } = useGetMyVerificationQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const blocked = !!verification && verification.status !== 'approved';
  React.useEffect(() => {
    if (blocked && !pathname.includes('/verification')) {
      router.replace('/(landlord)/verification' as any);
    }
  }, [blocked, pathname]);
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
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="properties"
        options={{
          title: 'Properties',
          tabBarIcon: ({ color, size }) => <Ionicons name="business-outline" size={size} color={color} />,
        }}
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            navigation.navigate('properties', { screen: 'index' });
          },
        })}
      />
      <Tabs.Screen
        name="messages"
        listeners={{
          tabPress: (e: any) => {
            e.preventDefault();
            router.navigate('/(landlord)/messages' as any);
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
      <Tabs.Screen name="inquiries"        options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="analytics"        options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="verification"     options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="notifications"    options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="announcements"    options={{ href: null, tabBarStyle: { display: 'none' } }} />
    </Tabs>
  );
}