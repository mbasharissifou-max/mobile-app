import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useEditProfile } from '../hooks/useEditProfile';
import { colors } from '@/shared/theme/colors';

export default function EditProfileScreen() {
  const router = useRouter();
  const { form, avatarUri, saving, updateField, handleAvatarChange, handleSave } = useEditProfile();

  const initials =
    (form.name || form.companyName || 'L')
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <Pressable onPress={handleSave} hitSlop={8} disabled={saving}>
            {saving ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Text style={styles.saveLink}>Save</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.avatarSection}>
          <Pressable onPress={handleAvatarChange} style={styles.avatarWrap}>
            <View style={styles.avatar}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarText}>{initials}</Text>
              )}
            </View>
            <View style={styles.cameraBadge}>
              <Ionicons name="camera-outline" size={14} color="#FFFFFF" />
            </View>
          </Pressable>
          <Pressable onPress={handleAvatarChange} hitSlop={8}>
            <Text style={styles.changePhoto}>Change Photo</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={form.name}
            onChangeText={(v) => updateField('name', v)}
            placeholder="Your full name"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={styles.fieldLabel}>Company Name</Text>
          <TextInput
            style={styles.input}
            value={form.companyName}
            onChangeText={(v) => updateField('companyName', v)}
            placeholder="Your company"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={styles.fieldLabel}>Email</Text>
          <View style={[styles.input, styles.inputLocked]}>
            <Text style={styles.lockedText} numberOfLines={1}>{form.email}</Text>
            <Ionicons name="lock-closed-outline" size={14} color={colors.textSecondary} />
          </View>
          <Text style={styles.helper}>Your email is your sign-in and can't be changed here.</Text>
        </View>

        <Pressable style={[styles.saveButton, saving && { opacity: 0.7 }]} onPress={handleSave} disabled={saving}>
          {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveButtonText}>Save Changes</Text>}
        </Pressable>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 100 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  saveLink: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.primary },
  avatarSection: { alignItems: 'center', marginBottom: 20, gap: 8 },
  avatarWrap: { width: 88, height: 88 },
  avatar: { width: 88, height: 88, borderRadius: 44, overflow: 'hidden', backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { width: '100%', height: '100%' },
  avatarText: { fontSize: 28, fontFamily: 'Inter_700Bold', color: '#FFFFFF' },
  cameraBadge: { position: 'absolute', right: 0, bottom: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary, borderWidth: 2, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  changePhoto: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.primary },
  card: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 4, marginBottom: 20 },
  fieldLabel: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.textSecondary, marginBottom: 4, marginTop: 10 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: 'Inter_400Regular', color: colors.textPrimary },
  inputLocked: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, backgroundColor: 'rgba(0,0,0,0.04)' },
  lockedText: { flex: 1, fontSize: 15, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  helper: { fontSize: 11, fontFamily: 'Inter_400Regular', color: colors.textSecondary, marginTop: 4 },
  saveButton: { marginHorizontal: 20, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  saveButtonText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
});
