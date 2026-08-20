import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/landlordData';

const ACTION_STYLES: Record<string, { iconColor: string; iconBackground: string }> = {
  '1': { iconColor: '#163B73', iconBackground: 'rgba(22, 59, 115, 0.094)' },
  '2': { iconColor: '#22C55E', iconBackground: 'rgba(34, 197, 94, 0.094)' },
  '3': { iconColor: '#0891B2', iconBackground: 'rgba(8, 145, 178, 0.094)' },
};

function ActionCard({
  action,
  actionStyle,
  onPress,
}: {
  action: { id: string; title: string; icon: string; route: string };
  actionStyle: { iconColor: string; iconBackground: string };
  onPress: () => void;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.iconBox, { backgroundColor: actionStyle.iconBackground }]}>
        <Ionicons name={action.icon as any} size={20} color={actionStyle.iconColor} />
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {action.title}
      </Text>
    </Pressable>
  );
}

export default function LandlordQuickActions() {
  const router = useRouter();

  return (
    <View style={styles.section}>
      <View style={styles.heading3}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      <View style={styles.containerMargin}>
        <View style={styles.container}>
          {QUICK_ACTIONS.map((action) => {
            const actionStyle = ACTION_STYLES[action.id] || ACTION_STYLES['1'];
            return (
              <ActionCard
                key={action.id}
                action={action}
                actionStyle={actionStyle}
               onPress={() => router.navigate(action.route as any)}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingTop: 20,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  heading3: {
    width: '100%',
    height: 20,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  containerMargin: {
    width: '100%',
    paddingTop: 12,
  },

  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 12,
  },

  card: {
    width: 109.67,
    minHeight: 118,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  cardPressed: {
    opacity: 0.75,
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  title: {
    width: '100%',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 17,
    textAlign: 'center',
    color: '#1A2A3A',
  },
});