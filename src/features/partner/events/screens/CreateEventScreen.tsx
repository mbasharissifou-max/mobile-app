import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { EVENT_CATEGORIES } from '../constants/eventsData';

export default function CreateEventScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 80 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700' }}>Create Event</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 12 }}>
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Title</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary }} value={title} onChangeText={setTitle} placeholder="Event title" placeholderTextColor={colors.textMuted} />
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {EVENT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
              <Pressable key={cat} onPress={() => setCategory(cat)} style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: category === cat ? colors.primary : colors.surfaceAlt }}><Text style={{ color: category === cat ? '#FFFFFF' : colors.textSecondary, fontWeight: '600', fontSize: 13 }}>{cat}</Text></Pressable>
            ))}
          </ScrollView>
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Date</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary }} value={date} onChangeText={setDate} placeholder="Mar 15, 2025" placeholderTextColor={colors.textMuted} />
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Location</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary }} value={location} onChangeText={setLocation} placeholder="Building, Room" placeholderTextColor={colors.textMuted} />
          <Text style={{ color: colors.textPrimary, fontSize: 14, fontWeight: '600' }}>Description</Text>
          <TextInput style={{ backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary, height: 80 }} value={description} onChangeText={setDescription} placeholder="Event details..." multiline placeholderTextColor={colors.textMuted} />
        </View>
      </ScrollView>
      <View style={{ position: 'absolute' as const, bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#FFFFFF' }}>
        <Pressable onPress={() => router.back()} style={{ backgroundColor: colors.primary, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 15 }}>Publish Event</Text></Pressable>
      </View>
    </ScreenWrapper>
  );
}