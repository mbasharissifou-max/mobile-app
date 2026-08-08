import React, { useState } from 'react';
import { View, Text, Pressable, Modal, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { MilitaryRank } from '../types/bah.types';
import { MILITARY_RANKS } from '../constants/bahData';

interface RankDropdownProps {
  value: string;
  onSelect: (rank: string) => void;
}

export function RankDropdown({ value, onSelect }: RankDropdownProps) {
  const [visible, setVisible] = useState(false);

  const enlisted = MILITARY_RANKS.filter((r) => r.category === 'enlisted');
  const warrant = MILITARY_RANKS.filter((r) => r.category === 'warrant');
  const officer = MILITARY_RANKS.filter((r) => r.category === 'officer');

  const renderGroup = (title: string, ranks: MilitaryRank[]) => (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.rankGrid}>
        {ranks.map((r) => {
          const isActive = value === r.id;
          return (
            <Pressable
              key={r.id}
              style={[styles.rankButton, isActive && styles.rankButtonActive]}
              onPress={() => {
                onSelect(r.id);
                setVisible(false);
              }}
            >
              <Text
                style={[styles.rankButtonText, isActive && styles.rankButtonTextActive]}
              >
                {r.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <>
      <Pressable style={styles.field} onPress={() => setVisible(true)}>
        <Text style={[styles.fieldText, !value && styles.placeholder]}>
          {value || 'Select Rank'}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
      </Pressable>

      <Modal visible={visible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Rank</Text>
              <Pressable onPress={() => setVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </Pressable>
            </View>
            <View style={styles.modalContent}>
              {renderGroup('Enlisted', enlisted)}
              {renderGroup('Warrant Officer', warrant)}
              {renderGroup('Officer', officer)}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  fieldText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textSecondary,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  modalContent: {
    gap: 16,
  },
  group: {
    gap: 8,
  },
  groupTitle: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  rankGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  rankButton: {
    backgroundColor: 'rgba(0,0,0,0.04)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  rankButtonActive: {
    backgroundColor: 'rgba(59,130,246,0.1)',
    borderColor: colors.primary,
  },
  rankButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: colors.textPrimary,
  },
  rankButtonTextActive: {
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
});