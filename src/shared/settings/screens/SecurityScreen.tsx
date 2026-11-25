import React from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useSecurity } from '../hooks/useSecurity';
import { PasswordField } from '../components/PasswordField';
import { DeleteAccountModal } from '../components/DeleteAccountModal';
import { colors } from '@/shared/theme/colors';

export default function SecurityScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };
  const {
    currentPassword, setCurrentPassword,
    newPassword, setNewPassword,
    confirmPassword, setConfirmPassword,
    errors, saving,
    showDeleteConfirm, setShowDeleteConfirm,
    deletePassword, setDeletePassword, deleteError, deleting,
    handleChangePassword, handleDeleteAccount,
  } = useSecurity();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Security</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Change Password</Text>
          <PasswordField
            label="Current Password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter current password"
            autoComplete="current-password"
            error={errors.currentPassword}
            returnKeyType="next"
          />
          <PasswordField
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            error={errors.newPassword}
            returnKeyType="next"
          />
          <PasswordField
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repeat new password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            returnKeyType="done"
            onSubmitEditing={() => void handleChangePassword()}
          />
          <Pressable
            style={[styles.saveButton, saving && styles.disabled]}
            onPress={() => void handleChangePassword()}
            disabled={saving}
            accessibilityRole="button"
            accessibilityLabel="Update password"
          >
            {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveButtonText}>Update Password</Text>}
          </Pressable>
        </View>

        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <Text style={styles.dangerSubtitle}>Deleting your account closes it and removes your personal details. You will be signed out and cannot sign back in.</Text>
          <Pressable style={styles.deleteButton} onPress={() => setShowDeleteConfirm(true)}>
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>

      <DeleteAccountModal
        visible={showDeleteConfirm}
        password={deletePassword}
        onChangePassword={setDeletePassword}
        error={deleteError}
        deleting={deleting}
        onConfirm={() => void handleDeleteAccount()}
        onCancel={() => {
          if (!deleting) setShowDeleteConfirm(false);
        }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  card: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 8, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  saveButton: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  disabled: { opacity: 0.7 },
  saveButtonText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
  dangerCard: { marginHorizontal: 20, borderWidth: 1.5, borderColor: '#EF4444', borderRadius: 20, padding: 16, gap: 8 },
  dangerTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#EF4444' },
  dangerSubtitle: { fontSize: 13, fontFamily: 'Inter_400Regular', color: colors.textSecondary, lineHeight: 18 },
  deleteButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#EF4444', borderRadius: 12, paddingVertical: 12, gap: 6, marginTop: 4 },
  deleteButtonText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#EF4444' },
});
