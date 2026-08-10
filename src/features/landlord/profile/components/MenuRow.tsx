import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { LandlordMenuItem } from '../types/profile.types';

interface Props {
  item: LandlordMenuItem;
  onPress: () => void;
}

export default function MenuRow({ item, onPress }: Props) {
  const isSignOut = item.id === 'signout';
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={[styles.iconBox, { backgroundColor: item.iconBg }]}>
        <Ionicons name={item.icon as any} size={20} color={isSignOut ? '#FFFFFF' : '#FFFFFF'} />
      </View>
      <Text style={[styles.label, isSignOut && { color: colors.error }]}>{item.label}</Text>
      {!isSignOut && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 'auto' }} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  label: { color: colors.textPrimary, fontSize: 15, fontWeight: '500', flex: 1 },
});