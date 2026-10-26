// src/features/military/properties/screens/PropertyDetailsScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Linking,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { usePropertyDetails } from '../hooks/usePropertyDetails';
import { usePropertyApply } from '../hooks/usePropertyApply';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import { useToast } from '@/shared/hooks/useToast';
import { usePropertyNearby } from '../hooks/usePropertyNearby';

// ── Detail sub-components ──────────────────────────────────────────────────
import { PropertyImageCarousel } from '../components/detail/PropertyImageCarousel';
import { PropertyInfoCard } from '../components/detail/PropertyInfoCard';
import { PropertyFeaturesSection } from '../components/detail/PropertyFeaturesSection';
import { PropertyDescriptionSection } from '../components/detail/PropertyDescriptionSection';
import { PropertyLandlordSection } from '../components/detail/PropertyLandlordSection';
import { PropertyLocationSection } from '../components/detail/PropertyLocationSection';
import { CommuteCard } from '../components/detail/CommuteCard';
import { NearbyResourcesSection } from '../components/detail/NearbyResourcesSection';
import { MonthlyCostSection } from '../components/detail/MonthlyCostSection';
import { MilitaryReviewsSection } from '../components/detail/MilitaryReviewsSection';
import { PropertyDetailsSkeleton } from '../components/detail/PropertyDetailsSkeleton';
// Removed PropertyDetailCTA import to fix overlap and white background issues

export default function PropertyDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const toast = useToast();

  const {
    property,
    loading,
    isSaved,
    toggleSave,
    isExpanded,
    toggleExpanded,
    refetch,
  } = usePropertyDetails(id || '');
  const { refreshControl } = usePullToRefresh(refetch);
  const { hasApplied, isApplying, checking, apply } = usePropertyApply(id || '');
  const [getOrCreateConversation, { isLoading: isOpeningChat }] =
    useGetOrCreateConversationMutation();
  // Real places around the listing (needs the listing to have coordinates).
  const nearby = usePropertyNearby(property?.lat, property?.lng);

  // ── Not found ──────────────────────────────────────────────────────────────
  if (loading) {
    return <PropertyDetailsSkeleton onBack={() => router.back()} />;
  }

  if (!property) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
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

  // Apply is locked while the request runs, while we're still checking whether
  // the user already applied, and for good once they have.
  const applyLocked = hasApplied || isApplying || checking;

  // Contact -> phone's built-in dialer with the landlord's number.
  const handleCallLandlord = async () => {
    const phone = (property.landlord?.phone ?? '').replace(/[^\d+]/g, '');
    if (!phone) {
      toast.info('No phone number', 'This landlord has not added a phone number yet.');
      return;
    }
    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      toast.error('Could not open the dialer', 'Please try again.');
    }
  };

  // Message -> in-app chat with the landlord (thread is created on first open;
  // it appears in both users' Messages tabs once a message is sent).
  const handleMessageLandlord = async () => {
    const landlordId = property.landlord?.id;
    if (!landlordId) {
      toast.error('Could not open chat', 'Landlord information is unavailable.');
      return;
    }
    if (isOpeningChat) return;
    try {
      const conversation = await getOrCreateConversation({
        participantIds: [landlordId],
      }).unwrap();
      router.push({
        pathname: '/(military)/messages/[conversationId]',
        params: {
          conversationId: conversation.id,
          name: property.landlord?.name ?? '',
        },
      } as any);
    } catch (e: any) {
      toast.error('Could not open chat', e?.message ?? 'Please try again.');
    }
  };

  const handleReport = () => {
    router.push({
      pathname: '/(military)/properties/property-detail/report-listing',
      params: {
        propertyId: id,
        propertyName: property.name,
        propertyAddress: property.location,
        landlordName: property.landlord?.name ?? '',
        propertyImage: property.images?.[0] ?? '',
      },
    } as any);
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
      >
        {/* ── Image Carousel ── */}
        <PropertyImageCarousel
          images={property.images}
          isSaved={isSaved}
          onBack={() => router.back()}
          onToggleSave={toggleSave}
          onReport={handleReport}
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
                onContact={handleCallLandlord}
                onMessage={handleMessageLandlord}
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

            {/* Commute to base */}
            {!!property.baseName && <CommuteCard propertyId={property.id} />}

            {/* Nearby resources */}
            {(nearby.length > 0 || (property.nearbyResources?.length ?? 0) > 0) && (
              <NearbyResourcesSection
                resources={nearby.length > 0 ? nearby : (property.nearbyResources ?? [])}
              />
            )}

            {/* Monthly cost breakdown */}
            {property.costBreakdown && (
              <MonthlyCostSection
                costBreakdown={property.costBreakdown}
                baseRentDisplay={property.priceDisplay}
              />
            )}

            {/* Military reviews */}
            {property.militaryReviews && (
              <MilitaryReviewsSection reviews={property.militaryReviews} />
            )}

            {/* ── Apply Now Button Section ── */}
            <View style={[styles.applyContainer, { paddingBottom: insets.bottom + 20 }]}>
              <Pressable
                style={[
                  styles.applyBtn,
                  hasApplied && styles.applyBtnApplied,
                  !hasApplied && applyLocked && styles.applyBtnBusy,
                ]}
                onPress={apply}
                disabled={applyLocked}
                accessibilityRole="button"
                accessibilityState={{ disabled: applyLocked, busy: isApplying }}
              >
                {/* Layout lives on an inner View (Fabric drops flexDirection set in a Pressable style). */}
                <View style={styles.applyBtnRow}>
                  {isApplying ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : hasApplied ? (
                    <Ionicons name="checkmark-circle" size={20} color="#1E7B3A" />
                  ) : null}
                  <Text style={[styles.applyBtnText, hasApplied && styles.applyBtnTextApplied]}>
                    {hasApplied ? 'Already applied' : isApplying ? 'Applying…' : 'Apply Now'}
                  </Text>
                </View>
              </Pressable>
            </View>
            
          </View>
        </LinearGradient>
      </ScrollView>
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
    paddingBottom: 0, // Removed extra padding so the button sits flush at the bottom
  },

  /* Apply Button */
  applyContainer: {
    marginTop: 24, // Creates a separate section spacing below the reviews
    marginBottom: 40, // Ensures the button isn't flush with the bottom of the screen
    alignItems: 'center',
  },
  applyBtn: {
    width: '100%',
    backgroundColor: '#163B73', // Standard HouseOps blue, no white background wrapper
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnBusy: {
    opacity: 0.6,
  },
  applyBtnApplied: {
    backgroundColor: '#E6F4EA',
    borderWidth: 1,
    borderColor: '#B7DFC2',
  },
  applyBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  applyBtnText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  applyBtnTextApplied: {
    color: '#1E7B3A',
  },
});
