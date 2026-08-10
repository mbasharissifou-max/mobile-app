import React from 'react';
import { ScrollView, View, Text, Pressable, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { MOCK_RESOURCES } from '../constants/resourcesData';

export default function ResourceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const resource = MOCK_RESOURCES.find((r) => r.id === id);

  if (!resource) return <ScreenWrapper paddingHorizontal={20} safeTop><Text style={{ color: colors.textSecondary, marginTop: 40 }}>Not found</Text></ScreenWrapper>;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700', flex: 1 }}>{resource.title}</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 12 }}>
          <View style={{ backgroundColor: colors.primaryLight + '22', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, alignSelf: 'flex-start' }}>
            <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600' }}>{resource.category}</Text>
          </View>
          <Text style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 20 }}>{resource.description}</Text>
          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="mail-outline" size={18} color={colors.primary} /><Text style={{ color: colors.textPrimary, fontSize: 14 }}>{resource.contactEmail}</Text></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="call-outline" size={18} color={colors.primary} /><Text style={{ color: colors.textPrimary, fontSize: 14 }}>{resource.phone}</Text></View>
            {resource.url ? <Pressable onPress={() => Linking.openURL(resource.url)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ionicons name="globe-outline" size={18} color={colors.primary} /><Text style={{ color: colors.primary, fontSize: 14, textDecorationLine: 'underline' as const }}>{resource.url}</Text></Pressable> : null}
          </View>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>{resource.viewCount} views · Created {resource.createdAt}</Text>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}