import React from 'react';
import { View, Text, Pressable, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../../shared/theme';
import { QUICK_ACTIONS } from '../constants/landlordData';

export default function LandlordQuickActions() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = width / 393;

  const cardWidth = (width - 40 - 24) / 4; // 20 padding, 8*3 gaps

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {QUICK_ACTIONS.map((action) => (
          <Pressable
            key={action.id}
            onPress={() => router.push(action.route as any)}
            style={[
              styles.card,
              {
                width: cardWidth,
                paddingVertical: 14 * scale,
                paddingHorizontal: 8 * scale,
                alignItems: 'center',
              },
            ]}
          >
            <LinearGradient
              colors={action.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.iconBox, { width: 44 * scale, height: 44 * scale, borderRadius: 14 * scale }]}
            >
              <Ionicons name={action.icon} size={20 * scale} color="#FFFFFF" />
            </LinearGradient>
            <Text
              style={[styles.title, { fontSize: 10 * scale, marginTop: 8 * scale }]}
              numberOfLines={1}
            >
              {action.title}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
  },
  iconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
});