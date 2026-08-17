// src/features/landlord/properties/screens/PropertyDetailManageScreen.tsx
//
// Figma "PropertyDetailsScreen" — 393×1128px scrollable
//
// Layout (top → bottom):
//   [PropertyDetailHero]        260px  full-bleed image + overlays
//   ── body padding 16px 20px ──────────────────────────────
//   Address row                 icon + "1247 Elmwood Ave, …"
//   [PropertyDetailStats]       top:20  three glass stat cards
//   [PropertyDetailDescription] top:20  glass description card
//   Amenities section           top:20
//   [PropertyDetailActions]     top:20  Edit + Delete Listing

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MOCK_LANDLORD_PROPERTIES } from '../constants/propertyData';
import { useToast }                 from '../../../../shared/hooks/useToast';
import { colors }                   from '../../../../shared/theme';

import PropertyDetailHero        from '../components/PropertyDetailHero';
import PropertyDetailStats       from '../components/PropertyDetailStats';
import PropertyDetailDescription from '../components/PropertyDetailDescription';
import PropertyDetailAmenities   from '../components/PropertyDetailAmenities';
import PropertyDetailActions     from '../components/PropertyDetailActions';

// Fallback description — in a real app this comes from the API
const DEFAULT_DESCRIPTION =
  'Spacious apartment in a prime location, featuring modern finishes throughout. ' +
  'Enjoy an open-concept living area, updated kitchen with stainless steel appliances, ' +
  'and generous closet space. Conveniently located near shopping, dining, and public transport.';

export default function PropertyDetailManageScreen() {
  const { id }  = useLocalSearchParams<{ id: string }>();
  const router  = useRouter();
  const insets  = useSafeAreaInsets();
  const toast   = useToast();

  const property = MOCK_LANDLORD_PROPERTIES.find((p) => p.id === id);

  // ── Not-found guard ───────────────────────────────────────────────────────
  if (!property) {
    return (
      <LinearGradient
        colors={['#FAFBFC', '#F0F6FF', '#F5F8FC']}
        start={{ x: 0.08, y: 0 }}
        end={{ x: 0.92, y: 1 }}
        style={styles.root}
      >
        <View style={[styles.notFound, { paddingTop: insets.top + 40 }]}>
          <Text style={{ color: colors.textSecondary }}>Property not found.</Text>
        </View>
      </LinearGradient>
    );
  }

  // ── Handlers ──────────────────────────────────────────────────────────────

  // Navigate to the add-property wizard in edit mode, pre-seeded with this property
  const handleEdit = () =>
    router.push(`/(landlord)/add-property?id=${property.id}&mode=edit` as any);

  const handleDelete = () =>
    Alert.alert(
      'Delete Listing',
      `Remove "${property.title}" permanently?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text:    'Delete',
          style:   'destructive',
          onPress: () => {
            toast.success('Listing deleted.');
            router.back();
          },
        },
      ],
    );

  const handleShare = () =>
    toast.info('Link copied — share with potential tenants.');

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <LinearGradient
      colors={['#FAFBFC', '#F0F6FF', '#F5F8FC']}
      start={{ x: 0.08, y: 0 }}
      end={{ x: 0.92, y: 1 }}
      style={styles.root}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {/* ── Hero image ─────────────────────────────────── */}
        <PropertyDetailHero
          property={property}
          onBack={router.back}
          onShare={handleShare}
        />

        {/* ── Body ───────────────────────────────────────── */}
        <View style={styles.body}>

          {/* Address */}
          <View style={styles.addressRow}>
            <Ionicons name="location-outline" size={14} color="#6B7FA3" />
            <Text style={styles.addressText}>
              {property.address}, {property.city}, {property.state} {property.zip}
            </Text>
          </View>

          {/* Stat cards */}
          <View style={styles.section}>
            <PropertyDetailStats
              beds={property.beds}
              baths={property.baths}
              sqft={property.sqft}
            />
          </View>

          {/* Description */}
          <View style={styles.section}>
            <PropertyDetailDescription
              description={DEFAULT_DESCRIPTION}
            />
          </View>

          {/* Amenities */}
          <View style={styles.section}>
            <PropertyDetailAmenities amenities={property.amenities} />
          </View>

          {/* Edit + Delete */}
          <View style={styles.section}>
            <PropertyDetailActions
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </View>

        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  notFound: {
    flex:       1,
    alignItems: 'center',
  },

  // ── Body ──────────────────────────────────────────
  body: {
    paddingHorizontal: 20,
    paddingTop:        16,
  },

  // Address row
  addressRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           6,
  },
  addressText: {
    flex:       1,
    color:      '#6B7FA3',
    fontSize:   14,
    fontWeight: '400',
    lineHeight: 20,
  },

  // Consistent top margin for each section
  section: {
    marginTop: 20,
  },
});