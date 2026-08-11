// src/features/military/properties/screens/PropertyDetailsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePropertyDetails } from '../hooks/usePropertyDetails';

// ── Detail sub-components ──────────────────────────────────────────────────
import { PropertyImageCarousel } from '../components/detail/PropertyImageCarousel';
import { PropertyInfoCard } from '../components/detail/PropertyInfoCard';
import { PropertyFeaturesSection } from '../components/detail/PropertyFeaturesSection';
import { PropertyDescriptionSection } from '../components/detail/PropertyDescriptionSection';
import { PropertyLandlordSection } from '../components/detail/PropertyLandlordSection';
import { PropertyLocationSection } from '../components/detail/PropertyLocationSection';
import { NearbyResourcesSection } from '../components/detail/NearbyResourcesSection';
import { MonthlyCostSection } from '../components/detail/MonthlyCostSection';
import { TenantReviewsSection } from '../components/detail/TenantReviewsSection';
import { PropertyDetailCTA } from '../components/detail/PropertyDetailCTA';

export default function PropertyDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    property,
    isSaved,
    toggleSave,
    isExpanded,
    toggleExpanded,
  } = usePropertyDetails(id || '');

  // ── Not found ──────────────────────────────────────────────────────────────
  if (!property) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false}>
        <View style={styles.notFound}>
          <Ionicons name="home-outline" size={48} color="#99A1AF" />
          <Text style={styles.notFoundText}>Property not found</Text>
          <Pressable style={styles.goBackBtn} onPress={() => router.back()}>
            <Text style={styles.goBackText}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ── Image Carousel ── */}
        <PropertyImageCarousel
          images={property.images}
          isSaved={isSaved}
          onBack={() => router.back()}
          onToggleSave={toggleSave}
        />

        {/* ── Scrollable content on gradient background ── */}
        <LinearGradient
          colors={['#FAFBFC', '#EEF4FF', '#F5F7FA']}
          locations={[0.0849, 0.5415, 0.9151]}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={styles.contentBg}
        >
          <View style={styles.content}>

            {/* Property info (name, price, badges, info strip) */}
            <PropertyInfoCard property={property} />

            {/* Property features */}
            {property.features && (
              <PropertyFeaturesSection features={property.features} />
            )}

            {/* Description */}
            {property.description && (
              <PropertyDescriptionSection
                description={property.description}
                isExpanded={isExpanded}
                onToggle={toggleExpanded}
              />
            )}

            {/* Landlord */}
            {property.landlord && (
              <PropertyLandlordSection
                landlord={property.landlord}
                onContact={() => {}}
                onMessage={() => {}}
              />
            )}

            {/* Location */}
            <PropertyLocationSection
              property={{
                location: property.location,
                baseDistance: property.baseDistance,
                baseName: property.baseName,
              }}
            />

            {/* Nearby resources */}
            {property.nearbyResources && (
              <NearbyResourcesSection resources={property.nearbyResources} />
            )}

            {/* Monthly cost breakdown */}
            {property.costBreakdown && (
              <MonthlyCostSection
                costBreakdown={property.costBreakdown}
                baseRentDisplay={property.priceDisplay}
              />
            )}

            {/* Tenant reviews */}
            {property.tenantReviews && (
              <TenantReviewsSection reviews={property.tenantReviews} />
            )}

            {/* Bottom spacer so content clears the sticky CTA */}
            <View style={{ height: insets.bottom + 100 }} />
          </View>
        </LinearGradient>
      </ScrollView>

      {/* ── Sticky bottom CTA ── */}
      <PropertyDetailCTA
        onApply={() => {}}
        paddingBottom={insets.bottom}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },

  /* Not found */
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  notFoundText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: '#6A7282',
  },
  goBackBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#163B73',
    borderRadius: 12,
  },
  goBackText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },

  /* Content */
  contentBg: {
    paddingTop: 16,
    paddingHorizontal: 20,
  },
  content: {
    paddingBottom: 128,
  },
});