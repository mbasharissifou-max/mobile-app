// src/features/landlord/properties/screens/PropertyDetailManageScreen.tsx

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useGetMyPropertyQuery } from '../services/landlordPropertiesApi';
import { mapLandlordProperty } from '../utils/landlordPropertyMappers';

import { useToast } from '../../../../shared/hooks/useToast';
import { colors } from '../../../../shared/theme';

import PropertyDetailHero from '../components/PropertyDetailHero';
import PropertyDetailStats from '../components/PropertyDetailStats';
import PropertyDetailDescription from '../components/PropertyDetailDescription';
import PropertyDetailAmenities from '../components/PropertyDetailAmenities';
import PropertyDetailActions from '../components/PropertyDetailActions';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

// --------------------------------------------------------------------------
// Fallback description
// --------------------------------------------------------------------------

const DEFAULT_DESCRIPTION =
  'Spacious apartment in a prime location, featuring modern finishes throughout. ' +
  'Enjoy an open-concept living area, updated kitchen with stainless steel appliances, ' +
  'and generous closet space. Conveniently located near shopping, dining, and public transport.';

// --------------------------------------------------------------------------
// Screen
// --------------------------------------------------------------------------

export default function PropertyDetailManageScreen() {
  const { id } =
    useLocalSearchParams<{ id: string }>();

  const router = useRouter();

  const insets =
    useSafeAreaInsets();

  const toast =
    useToast();

  const { data: propertyData } = useGetMyPropertyQuery(String(id ?? ''), { skip: !id });
  const property = propertyData ? mapLandlordProperty(propertyData) : undefined;

  // ------------------------------------------------------------------------
  // Not found
  // ------------------------------------------------------------------------

  if (!property) {
    return (
      <ScreenWrapper
        paddingHorizontal={0}
        safeTop={true}
        safeBottom={true}
      >
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>
            Property not found.
          </Text>
        </View>
      </ScreenWrapper>
    );
  }

  // ------------------------------------------------------------------------
  // Handlers
  // ------------------------------------------------------------------------

  const handleEdit = () =>
    router.push(
      `/(landlord)/add-property?id=${property.id}&mode=edit` as any,
    );

  const handleDelete = () => {
    Alert.alert(
      'Delete Listing',
      `Remove "${property.title}" permanently?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            toast.success('Listing deleted.');
            router.back();
          },
        },
      ],
    );
  };

  const handleShare = () =>
    toast.info(
      'Link copied — share with potential tenants.',
    );

  // ------------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------------

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom:
              insets.bottom + 120,
          },
        ]}
      >
        {/* ================================================================
            HERO
        ================================================================= */}

        <PropertyDetailHero
          property={property}
          onBack={router.back}
          onShare={handleShare}
        />

        {/* ================================================================
            BODY
        ================================================================= */}

        <View style={styles.body}>
          {/* --------------------------------------------------------------
              Address
          -------------------------------------------------------------- */}

          <View style={styles.addressRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color="#6B7FA3"
            />

            <Text style={styles.addressText}>
              {property.address}, {property.city},{' '}
              {property.state} {property.zip}
            </Text>
          </View>

          {/* --------------------------------------------------------------
              Stats
          -------------------------------------------------------------- */}

          <View style={styles.section}>
            <PropertyDetailStats
              beds={property.beds}
              baths={property.baths}
              sqft={property.sqft}
            />
          </View>

          {/* --------------------------------------------------------------
              Description
          -------------------------------------------------------------- */}

          <View style={styles.section}>
            <PropertyDetailDescription
              description={
                DEFAULT_DESCRIPTION
              }
            />
          </View>

          {/* --------------------------------------------------------------
              Amenities
          -------------------------------------------------------------- */}

          <View style={styles.section}>
            <PropertyDetailAmenities
              amenities={property.amenities}
            />
          </View>

          {/* --------------------------------------------------------------
              Actions
          -------------------------------------------------------------- */}

          <View style={styles.section}>
            <PropertyDetailActions
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// --------------------------------------------------------------------------
// Styles
// --------------------------------------------------------------------------

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 120,
  },

  // ------------------------------------------------------------------------
  // Not found
  // ------------------------------------------------------------------------

  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  notFoundText: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 20,
  },

  // ------------------------------------------------------------------------
  // Body
  // ------------------------------------------------------------------------

  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  // ------------------------------------------------------------------------
  // Address
  // ------------------------------------------------------------------------

  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  addressText: {
    flex: 1,
    color: '#6B7FA3',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },

  // ------------------------------------------------------------------------
  // Sections
  // ------------------------------------------------------------------------

  section: {
    marginTop: 20,
  },
});