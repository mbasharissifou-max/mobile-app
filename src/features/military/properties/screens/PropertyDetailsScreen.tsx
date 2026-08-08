import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { Button } from '@/shared/components/ui/Button';
import { usePropertyDetails } from '../hooks/usePropertyDetails';
import { PropertyGallery } from '../components/PropertyGallery';
import { PropertyFeatureGrid } from '../components/PropertyFeatureGrid';
import { LandlordCard } from '../components/LandlordCard';
import { CostBreakdown } from '../components/CostBreakdown';
import { colors } from '@/shared/theme/colors';
import { useToast } from '@/shared/hooks/useToast';

const DESCRIPTION = `This beautifully maintained property offers comfortable living in a prime location near base. Featuring modern amenities, spacious rooms, and a family-friendly neighborhood, it's perfect for military families.

The home includes recent upgrades to the kitchen and bathrooms, energy-efficient appliances, and a private backyard. The community offers excellent schools and convenient access to base facilities.

Schedule a viewing today — this property won't stay available for long!`;

const MOCK_FEATURES = [
  'Parking',
  'A/C',
  'Washer/Dryer',
  'Pet Friendly',
  'Pool',
  'Military Discount',
];

export default function PropertyDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const { property, isSaved, toggleSave, isExpanded, toggleExpanded } =
    usePropertyDetails(id);

  if (!property) {
    return (
      <ScreenWrapper safeTop={false}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Property not found</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Gallery */}
        <PropertyGallery
          images={property.images}
          isSaved={isSaved}
          verified={property.verified}
          onToggleSave={toggleSave}
        />

        <View style={styles.content}>
          {/* Section 1 — Title Block */}
          <View style={styles.section}>
            <Text style={styles.propertyName}>{property.name}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color={colors.textSecondary} />
              <Text style={styles.locationText}>{property.location}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.price}>
                ${property.price.toLocaleString()}
              </Text>
              <Text style={styles.pricePer}>/mo</Text>
            </View>
            <View style={styles.statsChips}>
              <View style={styles.statChip}>
                <MaterialCommunityIcons name="bed-outline" size={16} color={colors.primary} />
                <Text style={styles.statChipText}>{property.beds} Beds</Text>
              </View>
              <View style={styles.statChip}>
                <MaterialCommunityIcons name="shower" size={16} color={colors.primary} />
                <Text style={styles.statChipText}>{property.baths} Baths</Text>
              </View>
              <View style={styles.statChip}>
                <Ionicons name="resize-outline" size={16} color={colors.primary} />
                <Text style={styles.statChipText}>
                  {property.sqft.toLocaleString()} Sqft
                </Text>
              </View>
            </View>
          </View>

          {/* Section 2 — About */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>About This Property</Text>
            <Text style={styles.description} numberOfLines={isExpanded ? undefined : 4}>
              {DESCRIPTION}
            </Text>
            <Pressable onPress={toggleExpanded}>
              <Text style={styles.readMore}>
                {isExpanded ? 'Read Less' : 'Read More'}
              </Text>
            </Pressable>
          </View>

          {/* Section 3 — Features */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Property Features</Text>
            <PropertyFeatureGrid features={MOCK_FEATURES} />
          </View>

          {/* Section 4 — Landlord */}
          <LandlordCard
            name="Mitchell Properties"
            isVerified={true}
            rating={4.8}
            reviewCount={38}
            onMessage={() => toast.info('Opening chat...')}
            onCall={() => toast.info('Calling landlord...')}
          />

          {/* Section 5 — Cost Breakdown */}
          <CostBreakdown
            rent={property.price}
            securityDeposit={property.price}
            petDeposit={300}
            bahRate={2450}
          />

          {/* Bottom spacer for sticky footer */}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.stickyFooter}>
        <Pressable
          style={styles.applyButton}
          onPress={() => toast.success('Application submitted!')}
        >
          <Text style={styles.applyButtonText}>Apply Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#F5F5F0',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  section: {
    gap: 8,
  },
  propertyName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
    marginTop: 4,
  },
  price: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: colors.textPrimary,
  },
  pricePer: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  statsChips: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.08)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  statChipText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    padding: 16,
    gap: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
    lineHeight: 22,
  },
  readMore: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary,
    marginTop: 4,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  goBack: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
  stickyFooter: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  applyButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});