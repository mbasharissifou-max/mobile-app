import React from 'react';
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useEditProfile } from '../hooks/useEditProfile';
import { colors } from '@/shared/theme/colors';

export default function EditProfileScreen() {
  const router = useRouter();
  const { form, updateField, handleSave } = useEditProfile();

  const initials = form.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <Pressable onPress={handleSave} hitSlop={8}>
            <Text style={styles.saveLink}>Save</Text>
          </Pressable>
        </View>

        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Pressable>
            <Text style={styles.changePhoto}>Change Photo</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput style={styles.input} value={form.fullName} onChangeText={(v) => updateField('fullName', v)} placeholderTextColor={colors.textSecondary} />

          <Text style={styles.fieldLabel}>Rank</Text>
          <TextInput style={styles.input} value={form.rank} onChangeText={(v) => updateField('rank', v)} placeholderTextColor={colors.textSecondary} />

          <Text style={styles.fieldLabel}>Installation / Base</Text>
          <TextInput style={styles.input} value={form.baseName} onChangeText={(v) => updateField('baseName', v)} placeholderTextColor={colors.textSecondary} />

          <Text style={styles.fieldLabel}>Official Email</Text>
          <TextInput style={styles.input} value={form.email} onChangeText={(v) => updateField('email', v)} keyboardType="email-address" autoCapitalize="none" placeholderTextColor={colors.textSecondary} />

          <Text style={styles.fieldLabel}>Office Phone</Text>
          <TextInput style={styles.input} value={form.phone} onChangeText={(v) => updateField('phone', v)} keyboardType="phone-pad" placeholderTextColor={colors.textSecondary} />
        </View>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </Pressable>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  saveLink: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.primary },
  avatarSection: { alignItems: 'center', marginBottom: 20, gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 28, fontFamily: 'Inter_700Bold', color: '#FFFFFF' },
  changePhoto: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.primary },
  card: { marginHorizontal: 20, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 16, gap: 4, marginBottom: 20 },
  fieldLabel: { fontSize: 13, fontFamily: 'Inter_500Medium', color: colors.textSecondary, marginBottom: 4, marginTop: 10 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontFamily: 'Inter_400Regular', color: colors.textPrimary },
  saveButton: { marginHorizontal: 20, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  saveButtonText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
});
