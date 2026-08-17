// src/features/landlord/profile/components/business-profile/BusinessProfileBottomNav.tsx

import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';

interface Props {
  active?: 'home' | 'properties' | 'messages' | 'profile';
}

interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
  onPress: () => void;
}

function NavItem({ icon, label, active = false, onPress }: NavItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.navItem, pressed && styles.pressed]}
    >
      <Ionicons
        name={icon as any}
        size={22}
        color={active ? '#163B73' : '#9CA3AF'}
      />
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
        {label}
      </Text>
      {active && <View style={styles.activeIndicator} />}
    </Pressable>
  );
}

export function BusinessProfileBottomNav({ active = 'profile' }: Props) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.items}>
        <NavItem
          icon="home-outline"
          label="Home"
          active={active === 'home'}
          onPress={() => router.replace(ROUTES.LANDLORD.HOME)}
        />
        <NavItem
          icon="business-outline"
          label="Properties"
          active={active === 'properties'}
          onPress={() => router.replace(ROUTES.LANDLORD.PROPERTIES)}
        />
        <NavItem
          icon="chatbubble-outline"
          label="Messages"
          active={active === 'messages'}
          onPress={() => router.replace(ROUTES.LANDLORD.MESSAGES)}
        />
        <NavItem
          icon="person-outline"
          label="Profile"
          active={active === 'profile'}
          onPress={() => router.replace(ROUTES.LANDLORD.PROFILE)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 16,
    height: 81,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 28,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 8,
    zIndex: 100,
  },
  items: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
    paddingHorizontal: 15,
  },
  navItem: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navLabel: {
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    color: '#99A1AF',
  },
  navLabelActive: {
    color: '#163B73',
    fontWeight: '500',
  },
  activeIndicator: {
    width: 16,
    height: 2,
    borderRadius: 20,
    backgroundColor: '#163B73',
  },
  pressed: {
    opacity: 0.65,
  },
});