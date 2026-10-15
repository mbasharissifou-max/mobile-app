import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useEditProfile } from '../hooks/useEditProfile';
import { MILITARY_BRANCHES, RELATIONSHIP_OPTIONS } from '../constants/profileData';
import { colors } from '@/shared/theme/colors';

export default function EditProfileScreen() {
  const router = useRouter();
  const { form, avatarUri, updateField, handleAvatarChange, handleSave } = useEditProfile();

  const [branchModalVisible, setBranchModalVisible] = useState(false);
  const [relationModalVisible, setRelationModalVisible] = useState(false);

  const initials = form.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Custom Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <Pressable onPress={handleSave} hitSlop={8}>
          <Text style={styles.saveButton}>Save</Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Avatar Section */}
        <Pressable style={styles.avatarSection} onPress={handleAvatarChange}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>{initials}</Text>
            <View style={styles.avatarOverlay}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </View>
          </View>
          <Text style={styles.avatarHint}>Tap to change photo</Text>
        </Pressable>

        {/* Form Fields */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          {renderField('Full Name', form.fullName, (v) => updateField('fullName', v))}
          {renderField('Email', form.email, () => {}, true)}
          {renderField('Phone Number', form.phone, (v) => updateField('phone', v), false, 'phone-pad')}

          {/* Branch Dropdown */}
          <Text style={styles.fieldLabel}>Military Branch</Text>
          <Pressable
            style={styles.dropdownField}
            onPress={() => setBranchModalVisible(true)}
          >
            <Text style={styles.dropdownText}>{form.branch}</Text>
            <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
          </Pressable>

          {renderField('Rank', form.rank, (v) => updateField('rank', v))}
          {renderField('Current Duty Station', form.dutyStation, (v) => updateField('dutyStation', v))}

          {/* Bio */}
          <Text style={styles.fieldLabel}>Bio</Text>
          <TextInput
            style={styles.textArea}
            value={form.bio}
            onChangeText={(v) => updateField('bio', v)}
            multiline
            maxLength={200}
            placeholder="Tell us about yourself..."
            placeholderTextColor={colors.textSecondary}
          />
          <Text style={styles.charCount}>{form.bio.length}/200</Text>
        </View>

        {/* Emergency Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contact</Text>

          {renderField('Contact Name', form.emergencyName, (v) => updateField('emergencyName', v))}
          {renderField('Contact Phone', form.emergencyPhone, (v) => updateField('emergencyPhone', v), false, 'phone-pad')}

          {/* Relationship Dropdown */}
          <Text style={styles.fieldLabel}>Relationship</Text>
          <Pressable
            style={styles.dropdownField}
            onPress={() => setRelationModalVisible(true)}
          >
            <Text style={styles.dropdownText}>{form.emergencyRelation}</Text>
            <Ionicons name="chevron-down" size={18} color={colors.textSecondary} />
          </Pressable>
        </View>

        {/* Bottom spacer */}
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Branch Modal */}
      <Modal visible={branchModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Military Branch</Text>
              <Pressable onPress={() => setBranchModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </Pressable>
            </View>
            {MILITARY_BRANCHES.map((branch) => (
              <Pressable
                key={branch}
                style={[
                  styles.modalOption,
                  form.branch === branch && styles.modalOptionActive,
                ]}
                onPress={() => {
                  updateField('branch', branch);
                  setBranchModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.modalOptionText,
                    form.branch === branch && styles.modalOptionTextActive,
                  ]}
                >
                  {branch}
                </Text>
                {form.branch === branch && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>

      {/* Relationship Modal */}
      <Modal visible={relationModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Relationship</Text>
              <Pressable onPress={() => setRelationModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </Pressable>
            </View>
            {RELATIONSHIP_OPTIONS.map((rel) => (
              <Pressable
                key={rel}
                style={[
                  styles.modalOption,
                  form.emergencyRelation === rel && styles.modalOptionActive,
                ]}
                onPress={() => {
                  updateField('emergencyRelation', rel);
                  setRelationModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.modalOptionText,
                    form.emergencyRelation === rel && styles.modalOptionTextActive,
                  ]}
                >
                  {rel}
                </Text>
                {form.emergencyRelation === rel && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
}

function renderField(
  label: string,
  value: string,
  onChange: (v: string) => void,
  disabled = false,
  keyboard: 'default' | 'phone-pad' = 'default'
) {
  return (
    <View style={editStyles.fieldGroup}>
      <Text style={editStyles.fieldLabel}>{label}</Text>
      <TextInput
        style={[editStyles.fieldInput, disabled && editStyles.fieldDisabled]}
        value={value}
        onChangeText={onChange}
        editable={!disabled}
        keyboardType={keyboard}
        placeholderTextColor={colors.textSecondary}
      />
    </View>
  );
}

const editStyles = StyleSheet.create({
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  fieldInput: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  fieldDisabled: {
    opacity: 0.5,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
});

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colors.background || '#F5F5F0',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  saveButton: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  avatarLarge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 30,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
  avatarOverlay: {
    position: 'absolute' as const,
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarHint: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: colors.primary,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  textArea: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: 4,
  },
  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  dropdownText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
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
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  modalOptionActive: {
    backgroundColor: 'rgba(59,130,246,0.05)',
    borderRadius: 8,
    paddingHorizontal: 8,
    marginHorizontal: -8,
  },
  modalOptionText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  modalOptionTextActive: {
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
  },
});