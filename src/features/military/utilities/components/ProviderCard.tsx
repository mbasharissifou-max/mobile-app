import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';

import type { Provider } from '../types/utility.types';

interface ProviderCardProps {
  provider: Provider;

  // NEW — click whole provider row
  onPress: () => void;

  // Existing Connect action
  onConnect: () => void;
}

export function ProviderCard({
  provider,
  onPress,
  onConnect,
}: ProviderCardProps) {
  const initials = provider.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleConnectPress = (
    event: GestureResponderEvent
  ) => {
    /*
     * Prevent Connect from also triggering
     * the parent card's navigation.
     */
    event.stopPropagation();

    onConnect();
  };

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {initials}
        </Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>
          {provider.name}
        </Text>

        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>
              {provider.coverageArea}
            </Text>
          </View>

          <Text style={styles.price}>
            {provider.priceRange}
          </Text>
        </View>
      </View>

      {/* Rating */}
      <View style={styles.rating}>
        <Ionicons
          name="star"
          size={14}
          color={colors.accent}
        />

        <Text style={styles.ratingText}>
          {provider.rating}
        </Text>
      </View>

      {/* Connect Button */}
      {provider.isConnected ? (
        <View style={styles.connectedBadge}>
          <Ionicons
            name="checkmark-circle"
            size={16}
            color="#22C55E"
          />

          <Text style={styles.connectedText}>
            Connected
          </Text>
        </View>
      ) : (
        <Pressable
          style={styles.connectButton}
          onPress={handleConnectPress}
        >
          <Text style={styles.connectText}>
            Connect
          </Text>
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    flexWrap: 'wrap',
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },

  info: {
    flex: 1,
    gap: 4,
  },

  name: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },

  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  tag: {
    backgroundColor: 'rgba(59,130,246,0.08)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  tagText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.primary,
  },

  price: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  ratingText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },

  connectButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  connectText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },

  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  connectedText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#22C55E',
  },
});