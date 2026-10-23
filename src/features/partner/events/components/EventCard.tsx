import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { PartnerEvent } from '../types/event.types';
import StatusBadge from './StatusBadge';

type IconName = keyof typeof Ionicons.glyphMap;

interface EventCardProps {
  event: PartnerEvent;
  onView: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

function MetaRow({ icon, text, first }: { icon: IconName; text: string; first?: boolean }) {
  return (
    <View style={[styles.metaRow, !first && styles.metaRowMargin]}>
      <Ionicons name={icon} size={10} color="#163B73" />
      <Text style={styles.metaText} numberOfLines={1}>{text}</Text>
    </View>
  );
}

function ActionButton({
  icon, label, color, onPress,
}: { icon: IconName; label: string; color: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      style={styles.actionBtn}
    >
      <Ionicons name={icon} size={11} color={color} />
      <Text style={[styles.actionText, { color }]}>{label}</Text>
    </Pressable>
  );
}

export default function EventCard({ event, onView, onEdit, onDuplicate, onDelete }: EventCardProps) {
  return (
    <View style={styles.card}>
      {/* Image: 343 x 128, radius 16 16 0 0, fallback #F1F5F9 */}
      <View style={styles.imageWrap}>
        {event.coverUrl ? (
          <Image source={{ uri: event.coverUrl }} style={styles.image} />
        ) : event.image ? (
          <Image source={event.image} style={styles.image} />
        ) : null}
      </View>

      {/* Body: padding 16 */}
      <View style={styles.content}>
        {/* Title row: gap 8 */}
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{event.title}</Text>
          <StatusBadge label={event.status} />
        </View>

        {/* Meta rows: margin-top 8, rows spaced 6 */}
        <View style={styles.meta}>
          <MetaRow icon="calendar-outline" text={`${event.date} · ${event.time}`} first />
          <MetaRow icon="location-outline" text={event.location || 'Location not set'} />
          <MetaRow
            icon="people-outline"
            text={
              event.maxParticipants
                ? `${event.registeredCount} / ${event.maxParticipants} registered`
                : `${event.registeredCount} registered`
            }
          />
        </View>

        {/* Actions: margin-top 12, padding-top 12, border-top #F1F5F9, gap 12 */}
        <View style={styles.actions}>
          <ActionButton icon="eye-outline" label="View" color="#275DAD" onPress={onView} />
          <ActionButton icon="create-outline" label="Edit" color="#64748B" onPress={onEdit} />
          <ActionButton icon="copy-outline" label="Duplicate" color="#64748B" onPress={onDuplicate} />
          <View style={styles.actionSpacer} />
          <ActionButton icon="trash-outline" label="Delete" color="#EF4444" onPress={onDelete} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Figma: 345 x 292.5, glass bg, navy shadow 0 4 24 / 0.09
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },

  imageWrap: {
    height: 128,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },

  content: { padding: 16 },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  // Figma: Inter 700, 14px / 18px, #1D293D
  title: {
    flex: 1,
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 18,
    color: '#1D293D',
  },

  meta: { marginTop: 8 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaRowMargin: { marginTop: 6 },
  // Figma: Inter 400, 11px / 16px, #62748E
  metaText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    color: '#62748E',
    flexShrink: 1,
  },

  actions: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionSpacer: { flex: 1 },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  // Figma: Inter 600, 11px / 16px
  actionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
  },
});
