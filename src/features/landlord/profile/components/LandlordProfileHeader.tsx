import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { LandlordUser } from '../../home/types/landlord.types';
import { LandlordProfileStats } from '../types/profile.types';

interface Props {
  user: LandlordUser;
  stats: LandlordProfileStats;
}

export default function LandlordProfileHeader({ user, stats }: Props) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 16 }}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>JM</Text>
      </View>
      <Text style={styles.companyName}>{user.companyName}</Text>
      <Text style={styles.email}>{user.email}</Text>
      {user.isVerified && (
        <View style={styles.verifiedBadge}>
          <Ionicons name="shield-checkmark" size={14} color={colors.success} />
          <Text style={styles.verifiedText}>Verified Landlord</Text>
        </View>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
        <Text style={styles.rating}>{stats.rating}</Text>
        <Ionicons name="star" size={16} color={colors.accent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 80, height: 80, borderRadius: 28, backgroundColor: colors.primaryLight, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { color: '#FFFFFF', fontSize: 28, fontWeight: '700' },
  companyName: { color: colors.textPrimary, fontSize: 20, fontWeight: '700', marginBottom: 2 },
  email: { color: colors.textSecondary, fontSize: 14, marginBottom: 8 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.successLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  verifiedText: { color: colors.success, fontSize: 12, fontWeight: '600' },
  rating: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
});