import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useLandlordProfile } from '../hooks/useLandlordProfile';
import LandlordProfileHeader from '../components/LandlordProfileHeader';
import LandlordProfileStatsRow from '../components/LandlordProfileStats';
import MenuRow from '../components/MenuRow';

const SECTION_LABELS = ['Account', 'Support', 'Legal', ''];

export default function LandlordProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, stats, menuItems, handleSignOut } = useLandlordProfile();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20 }}>
          <LandlordProfileHeader user={user} stats={stats} />
          <LandlordProfileStatsRow stats={stats} />
          {menuItems.map((section, sIdx) => (
            <View key={sIdx} style={{ marginBottom: 16 }}>
              {SECTION_LABELS[sIdx] && <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' as const, marginBottom: 8 }}>{SECTION_LABELS[sIdx]}</Text>}
              <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 4 }}>
                {section.map((item) => (
                  <MenuRow
                    key={item.id}
                    item={item}
                    onPress={() => {
                      if (item.id === 'signout') handleSignOut();
                      else if (item.route) router.push(item.route as any);
                    }}
                  />
                ))}
              </View>
            </View>
          ))}
          <Text style={{ color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 8, marginBottom: 16 }}>Version 1.0.0</Text>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}