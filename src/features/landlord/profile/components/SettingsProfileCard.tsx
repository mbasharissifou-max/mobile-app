// src/features/landlord/profile/components/SettingsProfileCard.tsx

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import type { LandlordUser } from '../../home/types/landlord.types';
import { ROUTES } from '@/constants/routes';

interface Props {
  user: LandlordUser;
}

export function SettingsProfileCard({ user }: Props) {
  const router = useRouter();

  const displayName = user.name || user.companyName || 'Landlord';
  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handlePress = () => {
    router.push(ROUTES.LANDLORD.BUSINESS_PROFILE);
  };

  return (
    <View style={styles.card}>
      {/* Avatar circle */}
      <View style={styles.avatar}>
        {user.avatarUrl ? (
          <Image source={{ uri: user.avatarUrl }} style={styles.avatarImage} />
        ) : (
          <Text style={styles.avatarText}>{initials}</Text>
        )}
      </View>

      {/* Info column */}
      <View style={styles.infoCol}>
        {/* Name */}
        <Text style={styles.name} numberOfLines={1}>
          {displayName}
        </Text>

        {user.companyName ? (
          <Text style={styles.company} numberOfLines={1}>{user.companyName}</Text>
        ) : null}

        {/* Email */}
        <Text style={styles.email} numberOfLines={1}>
          {user.email ?? 'john@mitchellproperties.com'}
        </Text>

        {/* Verified Landlord badge */}
        {user.isVerified && (
          <View style={styles.verifiedRow}>
            <Ionicons
              name="checkmark-circle"
              size={11}
              color="#22C55E"
            />

            <Text style={styles.verifiedText}>
              Verified Landlord
            </Text>
          </View>
        )}
      </View>

      {/* Invisible touch layer.
          This does not affect the existing design/layout. */}
      <Pressable
        onPress={handlePress}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // GlassCard — white border variant (rgba 255,255,255,0.6)
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },

  // Avatar — 52×52 full circle
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 100,
    backgroundColor: '#275DAD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  avatarImage: {
    width: '100%',
    height: '100%',
  },

  // Info column — flex 1 so it fills space beside avatar
  infoCol: {
    flex: 1,
    gap: 2,
  },

  name: {
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 24,
    color: '#1A2A3A',
  },

  email: {
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  company: {
    fontWeight: '500',
    fontSize: 11,
    lineHeight: 15,
    color: '#6B7FA3',
  },

  // Verified badge row
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  verifiedText: {
    fontWeight: '600',
    fontSize: 12,
    lineHeight: 16,
    color: '#22C55E',
  },
});