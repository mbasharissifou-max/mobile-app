import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import { PasswordField } from './PasswordField';
import { useKeyboardHeight } from '@/shared/hooks/useKeyboardHeight';

interface Props {
  visible: boolean;
  password: string;
  onChangePassword: (value: string) => void;
  error?: string;
  deleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Final step before deleting the account: explains what happens and asks for the password. */
export function DeleteAccountModal({
  visible,
  password,
  onChangePassword,
  error,
  deleting,
  onConfirm,
  onCancel,
}: Props) {
  const keyboardHeight = useKeyboardHeight();

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCancel}>
      <View
        style={[
          styles.overlay,
          keyboardHeight > 0 && { paddingBottom: keyboardHeight },
        ]}
      >
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Ionicons name="warning" size={32} color="#EF4444" />
          </View>

          <Text style={styles.title}>Delete your account?</Text>
          <Text style={styles.message}>
            Your account will be closed and your personal details removed. Your events are
            unpublished, your resources hidden and your job listings expire. This cannot be undone.
          </Text>

          <View style={styles.field}>
            <PasswordField
              label="Enter your password to confirm"
              value={password}
              onChangeText={onChangePassword}
              placeholder="Your password"
              autoComplete="current-password"
              error={error}
              returnKeyType="done"
              onSubmitEditing={onConfirm}
            />
          </View>

          <View style={styles.buttons}>
            <Pressable style={styles.cancelButton} onPress={onCancel} disabled={deleting}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.confirmButton, deleting && styles.disabled]}
              onPress={onConfirm}
              disabled={deleting}
              accessibilityRole="button"
              accessibilityLabel="Delete my account"
            >
              {deleting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.confirmText}>Delete</Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: '88%',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
    backgroundColor: '#EF44441A',
  },
  title: { fontSize: 20, fontFamily: 'Inter_700Bold', color: colors.textPrimary },
  message: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  field: { width: '100%' },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 8, width: '100%' },
  cancelButton: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  confirmButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
  },
  disabled: { opacity: 0.7 },
  confirmText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
});
