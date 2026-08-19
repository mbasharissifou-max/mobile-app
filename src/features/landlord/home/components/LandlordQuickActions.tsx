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
      {/* Heading 3 */}
      <View style={styles.heading3}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      {/* Container:margin */}
      <View style={styles.containerMargin}>
        <View style={styles.container}>
          {QUICK_ACTIONS.map((action) => {
            const actionStyle = ACTION_STYLES[action.id] || ACTION_STYLES['1'];
            return (
              <Pressable
                key={action.id}
                onPress={() => router.push(action.route as any)}
                style={({ pressed }) => [styles.glassCard, pressed && styles.cardPressed]}
              >
                {/* DashboardScreen (44x44, radius 20px) */}
                <View style={[styles.iconBox, { backgroundColor: actionStyle.iconBackground }]}>
                  <Ionicons name={action.icon as any} size={20} color={actionStyle.iconColor} />
                </View>

                {/* Add Property / Analytics / Inquiries Text */}
                <Text style={styles.title} numberOfLines={1}>
                  {action.title}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /* Container (353px x 183px auto layout) */
  section: {
    width: 353,
    height: 183,
    paddingTop: 20,
    paddingHorizontal: 0,
    paddingBottom: 0,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  /* Heading 3 (353px x 20px) */
  heading3: {
    width: 353,
    height: 20,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  /* Quick Actions Text */
  sectionTitle: {
    width: 96,
    height: 20,
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  /* Container:margin (353px x 143px) */
  containerMargin: {
    width: 353,
    height: 143,
    paddingTop: 12,
  },

  /* Container (353px x 111px) */
  container: {
    width: 353,
    height: 111,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  /* GlassCard (109.67px x 111px, padding: 12px, gap: 8px) */
  glassCard: {
    width: 109.67,
    height: 111,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',

    /* Box Shadow: 0px 8px 32px rgba(22, 59, 115, 0.12) */
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },

  cardPressed: {
    opacity: 0.75,
  },

  /* DashboardScreen Icon Box (44px x 44px, radius: 20px) */
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8, /* Figma gap: 8px */
  },

  /* Text Label (11px, weight: 600, height: 17px, line-height: 16px) */
  title: {
    width: '100%',
    height: 17,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    color: '#1A2A3A',
  },
});