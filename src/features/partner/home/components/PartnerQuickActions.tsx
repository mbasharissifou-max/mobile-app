import React from 'react';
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
  {
    id: 'installation-info',
    label: 'Installation Info',
    icon: 'document-text-outline',
    route: '/(partner)/installation',
  },
  {
    id: 'events',
    label: 'Events',
    icon: 'calendar-outline',
    route: '/(partner)/events',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'flag-outline',
    route: '/(partner)/reports',
  },
  {
    id: 'job-management',
    label: 'Job Mgmt.',
    icon: 'briefcase-outline',
    route: '/(partner)/jobs',
  },
];

export default function PartnerQuickActions() {
  const router = useRouter();

  const row1 = QUICK_ACTIONS.slice(0, 3);
  const row2 = QUICK_ACTIONS.slice(3);

  const renderCard = (item: QuickActionItem) => (
    <View key={item.id} style={styles.cardOuterBox}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.label}
        onPress={() => router.push(item.route as any)}
        style={({ pressed }) => [
          styles.cardInner,
          pressed && styles.cardPressed,
        ]}
      >
        <LinearGradient
          colors={['#163B73', '#275DAD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >
          <Ionicons name={item.icon} size={20} color="#FFFFFF" />
        </LinearGradient>

        <Text style={styles.label} numberOfLines={2}>
          {item.label}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QUICK ACTIONS</Text>

      {/* ROW 1 */}
      <View style={styles.row}>
        {row1.map(renderCard)}
      </View>

      {/* ROW 2 */}
      <View style={styles.row}>
        {row2.map(renderCard)}
        <View style={styles.cardOuterBoxPlaceholder} />
        <View style={styles.cardOuterBoxPlaceholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 12,
  },

  title: {
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.3,
    fontFamily: 'Inter_700Bold',
    textTransform: 'uppercase',
    color: '#163B73',
    marginBottom: 10,
  },

  row: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  cardOuterBox: {
    width: '31%',
    height: 104,






  },

  cardOuterBoxPlaceholder: {
    width: '31%',
  },

  cardInner: {
    flex: 1,
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 10,
  },

  cardPressed: {
    opacity: 0.75,
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 8,
  },

  label: {
    fontSize: 11,
    lineHeight: 13,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    alignSelf: 'center',
    color: '#314158',
  },
});