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
      <View style={styles.row}>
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
              <Text style={styles.title} numberOfLines={2}>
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
    paddingTop: 12,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },

  card: {
    flex: 1,
    height: 111,
    padding: 12,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.12)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 4,
  },

  cardPressed: {
    opacity: 0.75,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    color: '#1A2A3A',
  },
});