import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';

export default function CreateJobScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 80 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700' }}>Create Job</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 12 }}>
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Job Title</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary }} value={title} onChangeText={setTitle} placeholder="Job title" placeholderTextColor={colors.textMuted} />
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Company</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary }} value={company} onChangeText={setCompany} placeholder="Company name" placeholderTextColor={colors.textMuted} />
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Description</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary, height: 80 }} value={description} onChangeText={setDescription} placeholder="Job description..." multiline placeholderTextColor={colors.textMuted} />
        </View>
      </ScrollView>
      <View style={{ position: 'absolute' as const, bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#FFFFFF' }}>
        <Pressable onPress={() => router.back()} style={{ backgroundColor: colors.primary, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 15 }}>Publish Job</Text></Pressable>
      </View>
    </ScreenWrapper>
  );
}