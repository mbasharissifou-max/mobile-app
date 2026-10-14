import React from 'react';
import { View, Text, Pressable, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { useLandlordDashboard } from '../hooks/useLandlordDashboard';

export default function LandlordGreetingHeader() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;
  const { greeting, userName, companyName } = useLandlordDashboard();

  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 13 * scale, color: colors.textSecondary, fontWeight: '500', marginBottom: 4 }}>
            {companyName}
          </Text>
          <Text style={{ fontSize: 24 * scale, color: colors.textPrimary, fontWeight: '700', marginBottom: 4 }}>
            {greeting}, {userName} 👋
          </Text>
          <Text style={{ fontSize: 14 * scale, color: colors.textSecondary }}>
            Manage your properties and military renters
          </Text>
        </View>
        <Pressable
          onPress={() => router.push('/(landlord)/notifications' as any)}
          style={{
            width: 48 * scale,
            height: 48 * scale,
            borderRadius: 18,
            backgroundColor: 'rgba(255,255,255,0.8)',
            borderWidth: 1.17,
            borderColor: 'rgba(255,255,255,0.8)',
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
            marginLeft: 12,
          }}
        >
          <Ionicons name="notifications-outline" size={22 * scale} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}