// src/features/landlord/properties/screens/LandlordPropertiesScreen.tsx
import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useMyProperties } from '../hooks/useMyProperties';
import { STATUS_TABS } from '../constants/propertyData';
import LandlordPropertyCard from '../components/LandlordPropertyCard';
import LandlordPropertyCardSkeleton from '../components/LandlordPropertyCard.skeleton';
import StatusTabRow from '../components/StatusTabRow';
import { useToast } from '../../../../shared/hooks/useToast'; // FIX: Added toast import

const EMPTY_MESSAGES: Record<string, string> = {
  active: 'No active listings yet',
  draft: 'No drafts',
  rejected: 'No rejected listings',
};

export default function LandlordPropertiesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast(); // FIX: Initialize toast
  const { loading, activeTab, filteredProperties, handleTabChange, handleDelete } = useMyProperties();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 16, marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>My Properties</Text>
            <Pressable
              onPress={() => router.push('/(landlord)/add-property' as any)}
              style={{ backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Add Property</Text>
            </Pressable>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <StatusTabRow activeTab={activeTab} onTabChange={handleTabChange} tabs={STATUS_TABS} />
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {loading ? (
            <>{[0, 1, 2].map((i) => <LandlordPropertyCardSkeleton key={i} />)}</>
          ) : filteredProperties.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 15 }}>{EMPTY_MESSAGES[activeTab]}</Text>
            </View>
          ) : (
            filteredProperties.map((prop) => (
              <LandlordPropertyCard
                key={prop.id}
                property={prop}
                onView={() => router.push(`/(landlord)/properties/${prop.id}` as any)}
                onEdit={() => router.push(`/(landlord)/properties/${prop.id}` as any)}
                onDelete={() => handleDelete(prop.id)}
                onCopy={() => toast.info('Property duplicated (demo)')}
              />
            ))
          )}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}