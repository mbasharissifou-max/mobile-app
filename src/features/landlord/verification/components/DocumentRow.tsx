import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';
import { VerificationDocument } from '../types/verification.types';

interface Props { doc: VerificationDocument; onUpload: (id: string) => void; }

export default function DocumentRow({ doc, onUpload }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{doc.label}</Text>
      {doc.isUploaded ? (
        <View style={styles.uploadedBadge}>
          <Ionicons name="checkmark-circle" size={14} color={colors.success} />
          <Text style={styles.uploadedText}>Uploaded</Text>
        </View>
      ) : (
        <Pressable onPress={() => onUpload(doc.id)} style={styles.uploadBtn}>
          <Text style={styles.uploadBtnText}>Upload</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.mutedBg },
  label: { color: colors.textPrimary, fontSize: 14, fontWeight: '500' },
  uploadedBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  uploadedText: { color: colors.success, fontSize: 12, fontWeight: '600' },
  uploadBtn: { backgroundColor: colors.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  uploadBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
});