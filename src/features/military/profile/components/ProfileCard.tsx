import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProfileCardProps {
  initials: string;
  /** Profile photo; the initials are shown when there isn't one. */
  avatarUrl?: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  pcsStatus: string;
  reportDate: string;
}

export function ProfileCard({
  initials,
  avatarUrl,
  name,
  email,
  phone,
  location,
  pcsStatus,
  reportDate,
}: ProfileCardProps) {
  return (
    <View style={styles.card}>
      {/* Top row: avatar + info */}
      <View style={styles.topRow}>
        {/* Avatar */}
        <View style={styles.avatar}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>{initials}</Text>
          )}
        </View>

        {/* Info column */}
        <View style={styles.infoCol}>
          {/* Name + verified badge */}
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>{name}</Text>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark" size={9} color="#FFFFFF" />
            </View>
          </View>

          {/* Email */}
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={11} color="#6B7A99" />
            <Text style={styles.infoText}>{email}</Text>
          </View>

          {/* Phone */}
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={11} color="#6B7A99" />
            <Text style={styles.infoText}>{phone}</Text>
          </View>

          {/* Location */}
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={11} color="#6B7A99" />
            <Text style={styles.infoText}>{location}</Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* PCS Status row */}
      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>PCS Status</Text>
        <View style={styles.statusValueRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusValue}>{pcsStatus}</Text>
        </View>
      </View>

      {/* Report Date row */}
      <View style={[styles.statusRow, { marginTop: 4 }]}>
        <Text style={styles.statusLabel}>Report Date</Text>
        <Text style={styles.reportDateValue}>{reportDate}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: '#163B73',
    justifyContent: 'center',
    alignItems: 'center',
    // Gradient approximation via shadow
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  avatarText: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  infoCol: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#0D1B2E',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 15,
    height: 15,
    borderRadius: 99,
    backgroundColor: '#275DAD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: '#6B7A99',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(22,59,115,0.08)',
    marginBottom: 14,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6B7A99',
  },
  statusValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: '#F4C542',
    opacity: 0.82,
  },
  statusValue: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
  },
  reportDateValue: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#0D1B2E',
  },
});
