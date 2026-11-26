// src/features/landlord/inquiries/components/InquiryCard.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Inquiry } from '../types/inquiry.types';

interface Props {
  inquiry: Inquiry;
  onAccept: () => void;
  onReject: () => void;
  onChat: () => void;
}

// Figma: badge bg + text per status
const STATUS_BADGE: Record<string, { bg: string; text: string; label: string }> = {
  new:      { bg: 'rgba(39,93,173,0.12)',   text: '#275DAD', label: 'New' },
  accepted: { bg: 'rgba(34,197,94,0.12)',   text: '#16A34A', label: 'Accepted' },
  pending:  { bg: 'rgba(245,158,11,0.15)',  text: '#D97706', label: 'Pending' },
  rejected: { bg: 'rgba(239,68,68,0.1)',    text: '#EF4444', label: 'Rejected' },
};

// Gradient for avatar background (initials)
const ROLE_GRADIENT: [string, string] = ['#62748E', '#314158'];

export default function InquiryCard({ inquiry, onAccept, onReject, onChat }: Props) {
  const badge = STATUS_BADGE[inquiry.status] ?? STATUS_BADGE.new;

  const initials = inquiry.militaryName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    // Figma GlassCard: rgba(255,255,255,0.85), border rgba(255,255,255,0.6), shadow 0 8 32 rgba(22,59,115,0.12), borderRadius 16
    <View style={styles.card}>

      {/* Row 1: Avatar + Name/Property */}
      <View style={styles.topRow}>
        {/* Avatar — Figma: 48×48, circular, gradient, online dot */}
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={ROLE_GRADIENT}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </LinearGradient>
          {/* Online dot — Figma: 12×12, #22C55E, border 1.17 white, absolute bottom-right */}
          <View style={styles.onlineDot} />
        </View>

        {/* Name + property */}
        <View style={styles.nameBlock}>
          <View style={styles.nameRow}>
            <Text style={styles.militaryName} numberOfLines={1}>
              {inquiry.militaryRank} {inquiry.militaryName}
            </Text>
            {/* Status badge — Figma: pill, bg+text per status */}
            <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
              <Text style={[styles.statusBadgeText, { color: badge.text }]}>
                {inquiry.withdrawn ? 'Withdrawn' : badge.label}
              </Text>
            </View>
          </View>
          {/* Property name row with icon */}
          <View style={styles.propertyRow}>
            <Ionicons name="home-outline" size={11} color="#6B7FA3" />
            <Text style={styles.propertyName} numberOfLines={1}>
              {inquiry.propertyName}
            </Text>
          </View>
        </View>
      </View>

      {/* Row 2: Stat pills — Figma: 3 pills, bg #F0F4FA, borderRadius 20, label 10px + value 12px bold */}
      <View style={styles.statsRow}>
        <View style={styles.statPill}>
          <Text style={styles.statLabel}>Move-in</Text>
          <Text style={styles.statValue}>{inquiry.moveInDate}</Text>
        </View>
        <View style={styles.statPill}>
          <Text style={styles.statLabel}>Budget</Text>
          <Text style={styles.statValue}>
            {inquiry.budgetMax > 0 ? `${inquiry.budgetMin}–${inquiry.budgetMax}` : 'Not stated'}
          </Text>
        </View>
        <View style={styles.statPill}>
          <Text style={styles.statLabel}>Family</Text>
          <Text style={styles.statValue}>{inquiry.familySize} {inquiry.familySize === 1 ? 'person' : 'people'}</Text>
        </View>
      </View>

      {inquiry.phone ? (
        <View style={styles.propertyRow}>
          <Ionicons name="call-outline" size={11} color="#6B7FA3" />
          <Text style={styles.propertyName}>{inquiry.phone}</Text>
        </View>
      ) : null}

      {/* Row 3: Message preview — Figma: fontSize 12, lineHeight 20, color #6B7FA3 */}
      <View style={styles.messageBlock}>
        <Text style={styles.messageText} numberOfLines={4}>
          {inquiry.message}
        </Text>
      </View>

      {/* Row 4: Action buttons — only for 'new', otherwise just the status badge shown above */}
      {inquiry.status === 'new' && (
        <View style={styles.actionsRow}>
          {/* Accept — Figma: #22C55E, text white bold */}
          <Pressable onPress={onAccept} style={[styles.actionBtn, styles.acceptBtn]}>
            <Text style={[styles.actionBtnText, { color: '#FFFFFF' }]}>Accept</Text>
          </Pressable>

          {/* Reject — Figma: rgba(239,68,68,0.1), text #EF4444 */}
          <Pressable onPress={onReject} style={[styles.actionBtn, styles.rejectBtn]}>
            <Text style={[styles.actionBtnText, { color: '#EF4444' }]}>Reject</Text>
          </Pressable>

          {/* Message — Figma: rgba(22,59,115,0.07), text #163B73 */}
          <Pressable onPress={onChat} style={[styles.actionBtn, styles.messageBtn]}>
            <Text style={[styles.actionBtnText, { color: '#163B73' }]}>Message</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // GlassCard — Figma exact
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1.17,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  // Top row: avatar + name block
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 0,
  },

  // Avatar — Figma: 48×48 circle
  avatarContainer: {
    width: 48,
    height: 48,
    position: 'relative',
    flexShrink: 0,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  // Online dot — Figma: 12×12, bottom-right, border 1.17 white
  onlineDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 1.17,
    borderColor: '#FFFFFF',
    bottom: 0,
    right: 0,
  },

  // Name block fills remaining width
  nameBlock: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  militaryName: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#1A2A3A',
    lineHeight: 20,
    flexShrink: 1,
  },

  // Status badge — Figma: pill, 2px 8px padding
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    flexShrink: 0,
  },
  statusBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },

  // Property row
  propertyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 2,
  },
  propertyName: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6B7FA3',
    lineHeight: 16,
  },

  // Stat pills row — Figma: 3 equal-width pills, gap 8, marginTop 12
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  statPill: {
    flex: 1,
    backgroundColor: '#F0F4FA',
    borderRadius: 20,
    padding: 8,
    alignItems: 'center',
    gap: 2,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#6B7FA3',
    lineHeight: 15,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#1A2A3A',
    lineHeight: 16,
    textAlign: 'center',
  },

  // Message preview — Figma: fontSize 12, lineHeight 20, color #6B7FA3
  messageBlock: {
    marginTop: 12,
  },
  messageText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6B7FA3',
    lineHeight: 20,
  },

  // Action buttons row — Figma: gap 8, marginTop 12, each flex:1, height ~32, borderRadius 20
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptBtn: {
    backgroundColor: '#22C55E',
  },
  rejectBtn: {
    backgroundColor: 'rgba(239,68,68,0.1)',
  },
  messageBtn: {
    backgroundColor: 'rgba(22,59,115,0.07)',
  },
  actionBtnText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    lineHeight: 16,
    textAlign: 'center',
  },
});