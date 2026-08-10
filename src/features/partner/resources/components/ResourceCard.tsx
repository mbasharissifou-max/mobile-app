import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { PartnerResource } from '../types/resource.types';

interface Props { resource: PartnerResource; onPress: () => void; }

export default function ResourceCard({ resource, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <Text style={styles.title}>{resource.title}</Text>
        {!resource.isPublished && <Text style={styles.draftBadge}>Draft</Text>}
      </View>
      <Text style={styles.category}>{resource.category}</Text>
      <Text style={styles.desc} numberOfLines={2}>{resource.description}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
          <Ionicons name="eye-outline" size={14} color={colors.textMuted} />
          <Text style={styles.statText}>{resource.viewCount}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 16, marginBottom: 10 },
  title: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', flex: 1 },
  draftBadge: { color: colors.warning, fontSize: 11, fontWeight: '600', backgroundColor: colors.warningLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  category: { color: colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 4 },
  desc: { color: colors.textSecondary, fontSize: 13 },
  statText: { color: colors.textMuted, fontSize: 12 },
});