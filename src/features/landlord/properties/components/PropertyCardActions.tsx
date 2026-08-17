// src/features/landlord/properties/components/PropertyCardActions.tsx
//
// Five action buttons rendered in the bottom strip of each GlassCard.
// Figma:
//   View / Edit / Duplicate / Share → background #F0F4FA, icon #163B73, label #6B7FA3
//   Delete                          → background rgba(239,68,68,0.08), icon+label #EF4444
//   Button size: ~57×44px, borderRadius 20, icon 14×14, label 9px 600

import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ActionButton {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  variant?: 'default' | 'danger';
}

interface Props {
  onView:      () => void;
  onEdit:      () => void;
  onDuplicate: () => void;
  onShare:     () => void;
  onDelete:    () => void;
}

export default function PropertyCardActions({
  onView,
  onEdit,
  onDuplicate,
  onShare,
  onDelete,
}: Props) {
  const actions: ActionButton[] = [
    { icon: 'eye-outline',    label: 'View',      onPress: onView,      variant: 'default' },
    { icon: 'pencil-outline', label: 'Edit',      onPress: onEdit,      variant: 'default' },
    { icon: 'copy-outline',   label: 'Duplicate', onPress: onDuplicate, variant: 'default' },
    { icon: 'share-outline',  label: 'Share',     onPress: onShare,     variant: 'default' },
    { icon: 'trash-outline',  label: 'Delete',    onPress: onDelete,    variant: 'danger'  },
  ];

  return (
    <View style={styles.row}>
      {actions.map((action) => {
        const isDanger = action.variant === 'danger';
        return (
          <Pressable
            key={action.label}
            onPress={action.onPress}
            style={[
              styles.btn,
              isDanger ? styles.btnDanger : styles.btnDefault,
            ]}
          >
            <Ionicons
              name={action.icon}
              size={18}
              color={isDanger ? '#EF4444' : '#163B73'}
            />
            <Text
              style={[
                styles.label,
                { color: isDanger ? '#EF4444' : '#6B7FA3' },
              ]}
            >
              {action.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           8,
    paddingTop:    10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(22,59,115,0.1)',
  },
  btn: {
    flex:           1,
    height:         44,
    borderRadius:   20,
    alignItems:     'center',
    justifyContent: 'center',
    gap:            4,
  },
  btnDefault: {
    backgroundColor: '#F0F4FA',
  },
  btnDanger: {
    backgroundColor: 'rgba(239,68,68,0.08)',
  },
  label: {
    fontSize:   9,
    fontWeight: '600',
    lineHeight: 14,
    textAlign:  'center',
  },
});
