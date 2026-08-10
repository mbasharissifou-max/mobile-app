import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { Inquiry } from '../types/inquiry.types';

interface Props {
  inquiry: Inquiry;
  onAccept: () => void;
  onReject: () => void;
  onChat: () => void;
}

const STATUS_COLORS = {
  new: { bg: colors.info + '22', text: colors.info },
  accepted: { bg: colors.successLight, text: colors.success },
  rejected: { bg: colors.errorLight, text: colors.error },
};

export default function InquiryCard({ inquiry, onAccept, onReject, onChat }: Props) {
  const statusColor = STATUS_COLORS[inquiry.status];

  return (
    <View style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={styles.tenantName}>{inquiry.tenantRank} {inquiry.tenantName}</Text>
        <View style={[styles.propBadge, { backgroundColor: colors.primaryLight + '22' }]}>
          <Text style={[styles.propBadgeText, { color: colors.primary }]}>{inquiry.propertyName}</Text>
        </View>
      </View>
      <View style={{ gap: 4, marginBottom: 8 }}>
        <Text style={styles.detail}>Move-in: {inquiry.moveInDate}</Text>
        <Text style={styles.detail}>Budget: ${inquiry.budgetMin} - ${inquiry.budgetMax}/mo</Text>
        <Text style={styles.detail}>Family size: {inquiry.familySize}</Text>
      </View>
      <Text style={styles.message} numberOfLines={1}>{inquiry.message}</Text>
      {inquiry.status === 'new' ? (
        <View style={[styles.actionRow, { marginTop: 12 }]}>
          <Pressable onPress={onAccept} style={[styles.actionBtn, { backgroundColor: colors.primary }]}>
            <Text style={styles.actionBtnText}>Accept</Text>
          </Pressable>
          <Pressable onPress={onReject} style={[styles.actionBtn, { backgroundColor: colors.error }]}>
            <Text style={styles.actionBtnText}>Reject</Text>
          </Pressable>
          <Pressable onPress={onChat} style={styles.chatBtn}>
            <Ionicons name="chatbubble-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>
      ) : (
        <View style={{ marginTop: 8 }}>
          <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
            <Text style={[styles.statusText, { color: statusColor.text }]}>{inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 12 },
  tenantName: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  propBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  propBadgeText: { fontSize: 11, fontWeight: '600' },
  detail: { color: colors.textSecondary, fontSize: 13 },
  message: { color: colors.textMuted, fontSize: 12, fontStyle: 'italic' },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10 },
  actionBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  chatBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusText: { fontSize: 12, fontWeight: '600' },
});