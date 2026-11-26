// src/features/landlord/properties/components/PropertyDetailActions.tsx
//
// Figma bottom action row:
//   "Edit"           → gradient #163B73→#275DAD, shadow, borderRadius 20, 170.5×46px
//   "Delete Listing" → rgba(239,68,68,0.08) bg, border rgba(239,68,68,0.2), borderRadius 20

import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
  onEdit:   () => void;
  onDelete: () => void;
  /** Shown only for approved listings (available <-> occupied). */
  onToggleOccupied?: () => void;
  occupied?: boolean;
  toggling?: boolean;
}

export default function PropertyDetailActions({
  onEdit,
  onDelete,
  onToggleOccupied,
  occupied,
  toggling,
}: Props) {
  return (
    <View style={{ gap: 12 }}>
    {onToggleOccupied ? (
      <Pressable
        onPress={onToggleOccupied}
        disabled={toggling}
        style={[styles.occupiedBtn, toggling && { opacity: 0.6 }]}
      >
        <Ionicons
          name={occupied ? 'key-outline' : 'checkmark-done-outline'}
          size={15}
          color="#163B73"
        />
        <Text style={styles.occupiedText}>
          {occupied ? 'Mark as Available' : 'Mark as Occupied'}
        </Text>
      </Pressable>
    ) : null}
    <View style={styles.row}>
      {/* Edit — gradient primary button */}
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.editGradient}
      >
        <Pressable onPress={onEdit} style={styles.editInner}>
          <Ionicons name="pencil-outline" size={15} color="#FFFFFF" />
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
      </LinearGradient>

      {/* Delete Listing — red ghost button */}
      <Pressable onPress={onDelete} style={styles.deleteBtn}>
        <Ionicons name="trash-outline" size={15} color="#EF4444" />
        <Text style={styles.deleteText}>Delete Listing</Text>
      </Pressable>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap:           12,
  },

  // Edit button
  editGradient: {
    flex:         1,
    borderRadius: 20,
    shadowColor:  '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation:    6,
  },
  editInner: {
    flexDirection:     'row',
    alignItems:        'center',
    justifyContent:    'center',
    gap:               8,
    paddingVertical:   12,
    paddingHorizontal: 20,
  },
  editText: {
    color:      '#FFFFFF',
    fontSize:   14,
    fontWeight: '600',
    lineHeight: 20,
  },

  // Delete button
  deleteBtn: {
    flex:              1,
    flexDirection:     'row',
    alignItems:        'center',
    justifyContent:    'center',
    gap:               8,
    paddingVertical:   12,
    paddingHorizontal: 20,
    backgroundColor:   'rgba(239,68,68,0.08)',
    borderWidth:       1,
    borderColor:       'rgba(239,68,68,0.2)',
    borderRadius:      20,
  },
  occupiedBtn: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             8,
    paddingVertical: 12,
    backgroundColor: 'rgba(22,59,115,0.07)',
    borderRadius:    20,
  },
  occupiedText: {
    color:      '#163B73',
    fontSize:   14,
    fontWeight: '600',
    lineHeight: 20,
  },
  deleteText: {
    color:      '#EF4444',
    fontSize:   14,
    fontWeight: '600',
    lineHeight: 20,
  },
});
