import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { PartnerEvent } from '../types/event.types';

interface Props { event: PartnerEvent; onPress: () => void; }

export default function EventCard({ event, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Text style={styles.title}>{event.title}</Text>
        {!event.isPublished && <Text style={styles.draftBadge}>Draft</Text>}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <Ionicons name="calendar-outline" size={14} color={colors.primary} />
        <Text style={styles.meta}>{event.date} · {event.time}</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
        <Text style={styles.location}>{event.location}</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
        <View style={{ backgroundColor: colors.primaryLight + '22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
          <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '600' }}>{event.category}</Text>
        </View>
        <Text style={styles.attendees}>{event.attendeeCount}/{event.maxAttendees} registered</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 },
  title: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  draftBadge: { color: colors.warning, fontSize: 11, fontWeight: '600', backgroundColor: colors.warningLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  meta: { color: colors.primary, fontSize: 13, fontWeight: '500' },
  location: { color: colors.textSecondary, fontSize: 13 },
  attendees: { color: colors.textMuted, fontSize: 12 },
});