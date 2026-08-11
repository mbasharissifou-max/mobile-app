// src/features/military/properties/components/detail/PropertyLandlordSection.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import type { PropertyLandlord } from '../../types/property.types';

interface PropertyLandlordSectionProps {
  landlord: PropertyLandlord;
  onContact: () => void;
  onMessage: () => void;
}

export function PropertyLandlordSection({
  landlord,
  onContact,
  onMessage,
}: PropertyLandlordSectionProps) {
  return (
    <SectionBlock label="Landlord">
      {/* Avatar + info row */}
      <View style={styles.header}>
        {landlord.avatarUri ? (
          <Image source={{ uri: landlord.avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarInitials}>
              {landlord.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.info}>
          {/* Name + verified badge */}
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={2}>
              {landlord.name}
            </Text>
            {landlord.isVerified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="shield-checkmark-outline" size={8} color="#163B73" />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>

          {/* Stars */}
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Ionicons
                key={s}
                name={s <= Math.round(landlord.rating) ? 'star' : 'star-outline'}
                size={14}
                color="#F4C542"
              />
            ))}
          </View>

          {/* Response time */}
          <Text style={styles.responseTime}>{landlord.responseTime}</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actions}>
        <Pressable style={styles.contactBtn} onPress={onContact}>
          <Ionicons name="call-outline" size={14} color="#FFFFFF" />
          <Text style={styles.contactText}>Contact</Text>
        </Pressable>
        <Pressable style={styles.messageBtn} onPress={onMessage}>
          <Ionicons name="chatbubble-outline" size={14} color="#364153" />
          <Text style={styles.messageText}>Message</Text>
        </Pressable>
      </View>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarFallback: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#163B73',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarInitials: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    flexWrap: 'wrap',
  },
  name: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#101828',
    flexShrink: 1,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 999,
    marginTop: 2,
  },
  verifiedText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
    lineHeight: 14,
    color: '#163B73',
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  responseTime: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#99A1AF',
  },

  /* Action buttons */
  actions: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 16,
  },
  contactBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    backgroundColor: '#163B73',
    borderRadius: 20,
    shadowColor: 'rgba(22,59,115,0.2)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  contactText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
  },
  messageBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  messageText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#364153',
  },
});
