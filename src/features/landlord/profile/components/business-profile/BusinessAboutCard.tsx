// src/features/landlord/profile/components/business-profile/BusinessAboutCard.tsx

import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  text: string;
  editing?: boolean;
  saving?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onEdit?: () => void;
  onCancel?: () => void;
  onSave?: () => void;
}

export function BusinessAboutCard({
  text,
  editing = false,
  saving = false,
  value = '',
  onChange,
  onEdit,
  onCancel,
  onSave,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>About</Text>
        {!editing && onEdit && (
          <Pressable onPress={onEdit} hitSlop={8} style={styles.editBtn}>
            <Ionicons name="create-outline" size={14} color="#275DAD" />
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
        )}
      </View>

      {editing ? (
        <>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            editable={!saving}
            multiline
            textAlignVertical="top"
            placeholder="Tell military families about your business"
            placeholderTextColor="rgba(26,42,58,0.4)"
          />

          <View style={styles.actions}>
            <Pressable onPress={onCancel} disabled={saving} style={[styles.btn, styles.btnGhost]}>
              <Text style={styles.btnGhostText}>Cancel</Text>
            </Pressable>
            <Pressable onPress={onSave} disabled={saving} style={[styles.btn, styles.btnPrimary, saving && { opacity: 0.7 }]}>
              {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.btnPrimaryText}>Save</Text>}
            </Pressable>
          </View>
        </>
      ) : (
        <Text style={styles.description}>{text}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 14, lineHeight: 20, fontWeight: '700', color: '#1A2A3A' },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  editText: { fontSize: 12, fontWeight: '600', color: '#275DAD' },
  description: { marginTop: 8, fontSize: 14, lineHeight: 23, fontWeight: '400', color: '#6B7FA3' },
  input: {
    marginTop: 8,
    minHeight: 110,
    borderWidth: 1,
    borderColor: 'rgba(22,59,115,0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    backgroundColor: '#F8FAFD',
  },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  btn: { flex: 1, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { borderWidth: 1, borderColor: 'rgba(22,59,115,0.2)' },
  btnGhostText: { fontSize: 14, fontWeight: '600', color: '#163B73' },
  btnPrimary: { backgroundColor: '#163B73' },
  btnPrimaryText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
});
