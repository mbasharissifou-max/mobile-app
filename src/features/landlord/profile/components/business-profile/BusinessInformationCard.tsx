// src/features/landlord/profile/components/business-profile/BusinessInformationCard.tsx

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

import type { BusinessEditForm, BusinessInformation } from '../../types/business-profile.types';
import { BusinessInformationRow } from './BusinessInformationRow';

interface Props {
  information: BusinessInformation;
  editing: boolean;
  saving: boolean;
  form: BusinessEditForm;
  onChange: (field: keyof BusinessEditForm, value: string) => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
}

const FIELDS: {
  key: Exclude<keyof BusinessEditForm, 'about'>;
  label: string;
  icon: string;
  keyboard?: 'default' | 'phone-pad' | 'url' | 'numeric';
  autoCapitalize?: 'none' | 'words' | 'sentences';
}[] = [
  { key: 'companyName', label: 'Company Name', icon: 'briefcase-outline', autoCapitalize: 'words' },
  { key: 'phone', label: 'Phone', icon: 'call-outline', keyboard: 'phone-pad' },
  { key: 'website', label: 'Website', icon: 'globe-outline', keyboard: 'url', autoCapitalize: 'none' },
  { key: 'address', label: 'Address', icon: 'location-outline', autoCapitalize: 'words' },
  { key: 'licenseNumber', label: 'License #', icon: 'document-text-outline', autoCapitalize: 'none' },
  { key: 'yearsExperience', label: 'Experience (Years)', icon: 'business-outline', keyboard: 'numeric' },
];

export function BusinessInformationCard({
  information,
  editing,
  saving,
  form,
  onChange,
  onEdit,
  onCancel,
  onSave,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Business Information</Text>
        {!editing && (
          <Pressable onPress={onEdit} hitSlop={8} style={styles.editBtn}>
            <Ionicons name="create-outline" size={14} color="#275DAD" />
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
        )}
      </View>

      {editing ? (
        <>
          {/* Email is the sign-in: read-only */}
          <BusinessInformationRow icon="mail-outline" label="Email (can't be changed)" value={information.email} />

          {FIELDS.map((f) => (
            <View key={f.key} style={styles.fieldRow}>
              <View style={styles.iconContainer}>
                <Ionicons name={f.icon as any} size={15} color="#163B73" />
              </View>
              <View style={styles.fieldBody}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <TextInput
                  style={styles.input}
                  value={form[f.key]}
                  onChangeText={(v) => onChange(f.key, v)}
                  keyboardType={f.keyboard ?? 'default'}
                  autoCapitalize={f.autoCapitalize ?? 'sentences'}
                  autoCorrect={false}
                  placeholder={f.label}
                  placeholderTextColor="rgba(26,42,58,0.4)"
                />
              </View>
            </View>
          ))}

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
        <>
          <BusinessInformationRow icon="mail-outline" label="Email" value={information.email} />
          <BusinessInformationRow icon="call-outline" label="Phone" value={information.phone} />
          <BusinessInformationRow icon="globe-outline" label="Website" value={information.website} />
          <BusinessInformationRow icon="location-outline" label="Address" value={information.address} />
          <BusinessInformationRow icon="document-text-outline" label="License #" value={information.licenseNumber} />
          <BusinessInformationRow icon="business-outline" label="Experience" value={information.experience} />
        </>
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
  fieldRow: { flexDirection: 'row', alignItems: 'flex-end', paddingTop: 14, gap: 12 },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 16,
    backgroundColor: 'rgba(22,59,115,0.063)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  fieldBody: { flex: 1 },
  fieldLabel: { fontSize: 11, lineHeight: 16, color: '#6B7FA3', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(22,59,115,0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#1A2A3A',
    backgroundColor: '#F8FAFD',
  },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: { flex: 1, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnGhost: { borderWidth: 1, borderColor: 'rgba(22,59,115,0.2)' },
  btnGhostText: { fontSize: 14, fontWeight: '600', color: '#163B73' },
  btnPrimary: { backgroundColor: '#163B73' },
  btnPrimaryText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
});
