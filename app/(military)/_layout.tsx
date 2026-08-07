// app/(military)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ROUTES } from '../../src/constants/routes';

function TabBarButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ width: 56, height: 56, borderRadius: 18, backgroundColor: '#163B73', alignItems: 'center', justifyContent: 'center', marginBottom: 8, shadowColor: '#163B73', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 10 }}>
      <Ionicons name="sparkles-outline" size={24} color="#F4C542" />
    </Pressable>
  );
}

export default function MilitaryLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#FFFFFF', borderTopWidth: 0, elevation: 20, shadowColor: '#163B73', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 16, height: 80, paddingBottom: 16, paddingTop: 8, borderRadius: 24, marginHorizontal: 16, marginBottom: 16, position: 'absolute' }, tabBarActiveTintColor: '#163B73', tabBarInactiveTintColor: '#99A1AF', tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 } }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: ({ color, size }) => <Ionicons name="search-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="ai" options={{ title: '', tabBarButton: () => <TabBarButton onPress={() => router.push(ROUTES.MILITARY.AI)} /> }} />
      <Tabs.Screen name="messages" options={{ title: 'Messages', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> }} />
    </Tabs>
  );
}