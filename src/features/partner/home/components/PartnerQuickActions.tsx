import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

type IconName = keyof typeof Ionicons.glyphMap;

interface QuickActionItem {
  id: string;
  label: string;
  icon: IconName;
  route: string;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  { id: 'installation-info', label: 'Installation Info', icon: 'business-outline', route: '/(partner)/installation' },
  { id: 'events', label: 'Events', icon: 'calendar-outline', route: '/(partner)/events' },
  { id: 'reports', label: 'Reports', icon: 'flag-outline', route: '/(partner)/reports' },
  { id: 'job-management', label: 'Job Mgmt.', icon: 'briefcase-outline', route: '/(partner)/jobs' },
];

const CARD_WIDTH = 109.5;

function QuickActionCard({ item, onPress }: { item: QuickActionItem; onPress: () => void }) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      style={[styles.card, pressed && styles.cardPressed]}
    >
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.iconBox}
      >
        <Ionicons name={item.icon} size={19} color="#FFFFFF" />
      </LinearGradient>

      <Text style={styles.label} numberOfLines={2}>
        {item.label}
      </Text>
    </Pressable>
  );
}

export default function PartnerQuickActions() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QUICK ACTIONS</Text>
      <View style={styles.grid}>
        {QUICK_ACTIONS.map((item) => (
          <QuickActionCard
            key={item.id}
            item={item}
            onPress={() => router.push(item.route as any)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 16,
  },

  title: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.3,
    fontFamily: 'Inter_700Bold',
    textTransform: 'uppercase',
    color: '#163B73',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 8,
  },

  card: {
    width: CARD_WIDTH,
    height: 90.5,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginRight: 8,
    marginBottom: 8,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 3,
  },

  cardPressed: {
    opacity: 0.75,
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  label: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0,
    color: '#314158',
    textAlign: 'center',
  },
});