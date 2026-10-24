import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useEditProfile } from '../hooks/useEditProfile';
import { colors } from '@/shared/theme/colors';

export default function EditProfileScreen() {
  const router = useRouter();
  const {
    form,
    errors,
    avatarUri,
    saving,
    loading,
    loadFailed,
    canEditBase,
    reload,
    updateField,
    handleAvatarChange,
    handleSave,
  } = useEditProfile();

  const initials = form.fullName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const blocked = saving || loading || loadFailed;

  return (
    <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <Pressable onPress={() => void handleSave()} hitSlop={8} disabled={blocked}>
          {saving ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Text style={[styles.saveLink, blocked && styles.disabled]}>Save</Text>
          )}
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.stateBox}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}

      {loadFailed ? (
        <View style={styles.stateBox}>
          <Text style={styles.stateText}>We couldn't load your profile.</Text>
          <Pressable style={styles.retryBtn} onPress={reload}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      ) : null}

      {!loading && !loadFailed ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable style={styles.avatarSection} onPress={() => void handleAvatarChange()} accessibilityRole="button" accessibilityLabel="Change profile photo">
            <View style={styles.avatar}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarText}>{initials}</Text>
              )}
              <View style={styles.avatarOverlay}>
                <Ionicons name="camera" size={14} color="#FFFFFF" />
              </View>
            </View>
            <Text style={styles.changePhoto}>Change Photo</Text>
          </Pressable>

          <View style={styles.card}>
            <Field
              label="Full Name"
              value={form.fullName}
              onChangeText={(v) => updateField('fullName', v)}
              maxLength={120}
              error={errors.fullName}
            />
            <Field
              label="Rank"
              value={form.rank}
              onChangeText={(v) => updateField('rank', v)}
              maxLength={20}
              error={errors.rank}
            />
            <Field
              label="Installation / Base"
              value={form.baseName}
              onChangeText={(v) => updateField('baseName', v)}
              editable={canEditBase}
              placeholder={canEditBase ? undefined : 'No installation linked to your account'}
              maxLength={120}
              error={errors.baseName}
            />
            <Field label="Official Email" value={form.email} editable={false} hint="Your email can't be changed here." />
            <Field
              label="Office Phone"
              value={form.phone}
              onChangeText={(v) => updateField('phone', v)}
              keyboardType="phone-pad"
              maxLength={40}
              error={errors.phone}
            />
          </View>

          <Pressable
            style={[styles.saveButton, blocked && styles.disabled]}
            onPress={() => void handleSave()}
            disabled={blocked}
            accessibilityRole="button"
            accessibilityLabel="Save changes"
          >
            {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveButtonText}>Save Changes</Text>}
          </Pressable>
        </ScrollView>
      ) : null}
    </ScreenWrapper>
  );
}

function Field({
  label,
  value,
  onChangeText,
  editable = true,
  keyboardType,
  placeholder,
  maxLength,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChangeText?: (v: string) => void;
  editable?: boolean;
  keyboardType?: 'default' | 'phone-pad';
  placeholder?: string;
  maxLength?: number;
  error?: string;
  hint?: string;
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, !editable && styles.inputReadOnly, !!error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        keyboardType={keyboardType}
        placeholder={placeholder}
        maxLength={maxLength}
        autoCapitalize={keyboardType ? 'none' : 'words'}
        placeholderTextColor={colors.textSecondary}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : hint ? <Text style={styles.hintText}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  saveLink: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.primary },
  disabled: { opacity: 0.5 },
  stateBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 80 },
  stateText: { fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  retryBtn: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: colors.primary, borderRadius: 12 },
  retryText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
  avatarSection: { alignItems: 'center', marginBottom: 20, gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: '100%', height: '100%', borderRadius: 40 },
  avatarText: { fontSize: 28, fontFamily: 'Inter_700Bold', color: '#FFFFFF' },
  avatarOverlay: { position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  changePhoto: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.primary },
  card: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 4, marginBottom: 20 },
  fieldLabel: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.textSecondary, marginBottom: 4, marginTop: 10 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: 'Inter_400Regular', color: colors.textPrimary },
  inputReadOnly: { backgroundColor: 'rgba(0,0,0,0.04)', color: colors.textSecondary },
  inputError: { borderColor: '#EF4444' },
  errorText: { marginTop: 4, fontSize: 12, fontFamily: 'Inter_400Regular', color: '#EF4444' },
  hintText: { marginTop: 4, fontSize: 12, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  saveButton: { marginHorizontal: 20, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  saveButtonText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
});
