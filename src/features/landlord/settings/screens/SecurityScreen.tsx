import React from 'react';
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useSecurity } from '../hooks/useSecurity';
import { colors } from '@/shared/theme/colors';

export default function SecurityScreen() {
  const router = useRouter();
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(landlord)/profile' as any);
    }
  };
  const {
    currentPassword, setCurrentPassword,
    newPassword, setNewPassword,
    confirmPassword, setConfirmPassword,
    showDeleteConfirm, setShowDeleteConfirm,
    handleChangePassword, handleDeleteAccount,
  } = useSecurity();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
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
          <Text style={styles.fieldLabel}>Current Password</Text>
          <TextInput style={styles.input} value={currentPassword} onChangeText={setCurrentPassword} placeholder="Enter current password" placeholderTextColor={colors.textSecondary} secureTextEntry />
          <Text style={styles.fieldLabel}>New Password</Text>
          <TextInput style={styles.input} value={newPassword} onChangeText={setNewPassword} placeholder="Enter new password" placeholderTextColor={colors.textSecondary} secureTextEntry />
          <Text style={styles.fieldLabel}>Confirm New Password</Text>
          <TextInput style={styles.input} value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Confirm new password" placeholderTextColor={colors.textSecondary} secureTextEntry />
          <Pressable style={styles.saveButton} onPress={handleChangePassword}>
            <Text style={styles.saveButtonText}>Update Password</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.cardTitle}>Two-Factor Authentication</Text>
              <Text style={styles.cardSubtitle}>Add an extra layer of security</Text>
            </View>
            <Pressable style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Coming Soon</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <Text style={styles.dangerSubtitle}>Once you delete your account, there is no going back. This action is irreversible.</Text>
          <Pressable style={styles.deleteButton} onPress={() => setShowDeleteConfirm(true)}>
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>

      <ConfirmModal
        visible={showDeleteConfirm}
        title="Delete Account?"
        message="This action cannot be undone. All your data will be permanently deleted."
        confirmLabel="Delete"
        variant="danger"
        icon="warning"
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteAccount}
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
  cardSubtitle: { fontSize: 13, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  fieldLabel: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.textSecondary, marginBottom: 4, marginTop: 4 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: 'Inter_400Regular', color: colors.textPrimary },
  saveButton: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  saveButtonText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  comingSoonBadge: { backgroundColor: 'rgba(0,0,0,0.06)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  comingSoonText: { fontSize: 11, fontFamily: 'Inter_600SemiBold', color: colors.textSecondary },
  dangerCard: { marginHorizontal: 20, borderWidth: 1.5, borderColor: '#EF4444', borderRadius: 20, padding: 16, gap: 8 },
  dangerTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#EF4444' },
  dangerSubtitle: { fontSize: 13, fontFamily: 'Inter_400Regular', color: colors.textSecondary, lineHeight: 18 },
  deleteButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#EF4444', borderRadius: 12, paddingVertical: 12, gap: 6, marginTop: 4 },
  deleteButtonText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#EF4444' },
});