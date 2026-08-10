import React from 'react';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { MOCK_LANDLORD_PROPERTIES } from '../constants/propertyData';
import PropertyStatusBadge from '../components/PropertyStatusBadge';

export default function PropertyDetailManageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const property = MOCK_LANDLORD_PROPERTIES.find((p) => p.id === id);

  if (!property) {
    return (
      <ScreenWrapper paddingHorizontal={20} safeTop>
        <Text style={{ color: colors.textSecondary, marginTop: 40 }}>Property not found</Text>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Text style={{ fontSize: 20, color: colors.textPrimary, fontWeight: '700', flex: 1 }}>{property.title}</Text>
          <PropertyStatusBadge status={property.status} />
        </View>
        {property.images[0] && (
          <Image source={{ uri: property.images[0] }} style={{ width: '100%', height: 220, resizeMode: 'cover' }} />
        )}
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '600', marginBottom: 4 }}>{property.address}, {property.city}, {property.state}</Text>
          <Text style={{ fontSize: 20, color: colors.primary, fontWeight: '700', marginBottom: 8 }}>{property.priceDisplay}</Text>
          <View style={{ flexDirection: 'row', gap: 16, marginBottom: 16 }}>
            <Text style={{ color: colors.textSecondary }}>{property.beds} bed</Text>
            <Text style={{ color: colors.textSecondary }}>{property.baths} bath</Text>
            <Text style={{ color: colors.textSecondary }}>{property.sqft} sqft</Text>
          </View>
          <Text style={{ fontSize: 14, color: colors.textSecondary, marginBottom: 8 }}>Available from: {property.availableFrom}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {property.amenities.map((a) => (
              <View key={a} style={{ backgroundColor: colors.mutedBg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 }}>
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{a}</Text>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 16, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="eye-outline" size={16} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 13 }}>{property.viewCount} views</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="chatbubble-outline" size={16} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 13 }}>{property.inquiryCount} inquiries</Text>
            </View>
          </View>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}