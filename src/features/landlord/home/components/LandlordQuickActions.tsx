import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/landlordData';

const ACTION_STYLES: Record<string, { iconColor: string; iconBackground: string }> = {
  '1': { iconColor: '#163B73', iconBackground: 'rgba(22, 59, 115, 0.094)' },
  '2': { iconColor: '#22C55E', iconBackground: 'rgba(34, 197, 94, 0.094)' },
  '3': { iconColor: '#0891B2', iconBackground: 'rgba(8, 145, 178, 0.094)' },
};

export default function LandlordQuickActions() {
  const router = useRouter();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.container}>
        {QUICK_ACTIONS.map((action) => {
          const actionStyle = ACTION_STYLES[action.id];
          return (
            <Pressable
              key={action.id}
              onPress={() => router.push(action.route as any)}
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            >
              <View style={[styles.iconContainer, { backgroundColor: actionStyle.iconBackground }]}>
                <Ionicons name={action.icon as any} size={20} color={actionStyle.iconColor} />
              </View>

              <Text style={styles.title} numberOfLines={1}>
                {action.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: 10,
    width: '100%',
  },

  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    marginBottom: 12,
  },

  container: {
    width: '100%',
    maxWidth: 353,
    height: 111,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  card: {
    width: 109.67,
    height: 111,
    borderRadius: 16,
    padding: 12,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(225, 233, 246, 0.95)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 28,
    elevation: 7,
    overflow: 'hidden',
  },

  cardPressed: {
    opacity: 0.75,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    height: 17,
    width: '100%',
    textAlign: 'center',
    color: '#1A2A3A',
    marginTop: 2,
  },
});