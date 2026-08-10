import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';
import { ActivityItem } from '../types/landlord.types';

const ICON_MAP: Record<ActivityItem['type'], string> = {
  property_approved: 'checkmark-circle',
  new_inquiry: 'person-add',
  property_viewed: 'eye',
  verification_done: 'shield-checkmark',
  new_message: 'chatbubble',
};

export default function LandlordActivityFeed() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { activities } = useLandlordDashboard();

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={[styles.sectionTitle, { fontSize: 16 * scale }]}>Recent Activity</Text>
        <Pressable onPress={() => router.push('/(landlord)/notifications' as any)}>
          <Text style={[styles.seeAll, { fontSize: 13 * scale }]}>See All</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        {activities.map((item, index) => (
          <React.Fragment key={item.id}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 * scale }}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    width: 40 * scale,
                    height: 40 * scale,
                    borderRadius: 12 * scale,
                    backgroundColor: item.iconColor,
                  },
                ]}
              >
                <Ionicons name={ICON_MAP[item.type] as any} size={18 * scale} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1, marginLeft: 12 * scale }}>
                <Text style={[styles.actTitle, { fontSize: 14 * scale }]}>{item.title}</Text>
                <Text style={[styles.actSub, { fontSize: 12 * scale }]}>{item.subtitle}</Text>
              </View>
              <Text style={[styles.actTime, { fontSize: 11 * scale }]}>{item.timestamp}</Text>
            </View>
            {index < activities.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 16,
  },
  iconCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  actTitle: {
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: 2,
  },
  actSub: {
    color: colors.textSecondary,
  },
  actTime: {
    color: colors.textMuted,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.mutedBg,
  },
});