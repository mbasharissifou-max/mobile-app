import React from 'react';
import { View, Text, Pressable, FlatList, Dimensions, Image, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Property, IoniconName } from '../types/home.types';
import { colors } from '../../../../shared/theme';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = 230;

const StatItem = ({ icon, label }: { icon: IoniconName; label: string }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
    <Ionicons name={icon} size={12} color={colors.textSecondary} />
    <Text style={{ fontSize: 11, color: colors.textSecondary, fontWeight: '400' }}>{label}</Text>
  </View>
);

const PropertyCard = ({
  item,
  isFavorited,
  onToggleFavorite,
}: {
  item: Property;
  isFavorited: boolean;
  onToggleFavorite: (id: string) => void;
}) => {
  const router = useRouter();

  const cardStyle: ViewStyle = {
    width: CARD_WIDTH,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 8,
  };

  const handlePress = () => {
    router.push(`/(military)/properties/property-detail/${item.id}` as any);
  };

  return (
    <View style={cardStyle}>
      {/* --- IMAGE SECTION --- */}
      <View style={{ width: '100%', height: 140, position: 'relative' }}>
        <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />

        {/* Image Overlay Gradient */}
        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0) 50%', 'rgba(0,0,0,0.3)']}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />

        {/* Verified Badge */}
        {item.verified && (
          <View style={{ position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(22, 59, 115, 0.85)', borderRadius: 100, paddingVertical: 4, paddingHorizontal: 8, gap: 4 }}>
            <Ionicons name="shield-checkmark" size={14} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '600' }}>Verified</Text>
          </View>
        )}

        {/* Favorite / Heart Button - Toggleable */}
        <Pressable
          onPress={() => onToggleFavorite(item.id)}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: isFavorited ? 'rgba(255, 77, 109, 0.25)' : 'rgba(0,0,0,0.3)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Ionicons
            name={isFavorited ? 'heart' : 'heart-outline'}
            size={18}
            color={isFavorited ? '#FF4D6D' : '#FFFFFF'}
          />
        </Pressable>

        {/* Price Tag */}
        <Text style={{ position: 'absolute', bottom: 12, left: 12, color: '#FFFFFF', fontSize: 18, fontWeight: '700' }}>
          {item.price}
        </Text>
      </View>

      {/* --- DETAILS SECTION --- */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 14, fontWeight: '700', color: colors.textPrimary, lineHeight: 21 }}>
          {item.name}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
          <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
          <Text style={{ fontSize: 11, color: colors.textSecondary }}>{item.location}</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 }}>
          <StatItem icon="bed-outline" label={item.beds} />
          <StatItem icon="water-outline" label={item.baths} />
          <StatItem icon="navigate-outline" label={item.distance} />
        </View>

        {/* View Details Button */}
        <Pressable onPress={handlePress}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ marginTop: 12, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>View Details</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
};

interface FeaturedPropertiesProps {
  /** From GET /properties. `isSaved` comes from GET /properties/saved/mine. */
  properties: Property[];
  /** Calls POST /properties/:id/save — replaces the old local useState. */
  onToggleSave: (id: string) => void;
  /** Destination name when one is set, e.g. "Fort Carson". */
  destinationLabel?: string | null;
}

export const FeaturedProperties = ({ properties, onToggleSave, destinationLabel }: FeaturedPropertiesProps) => {
  const router = useRouter();

  return (
    <View style={{ marginTop: 20 }}>
      {/* --- HEADER --- */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 }}>
        <Text style={{ fontSize: 17, fontWeight: '700', color: colors.textPrimary }}>
          {destinationLabel ? `New homes near ${destinationLabel}` : 'New Listings'}
        </Text>
       <Pressable onPress={() => router.push('/(military)/properties' as any)}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.primaryLight }}>See All</Text>
        </Pressable>
      </View>

      {/* --- HORIZONTAL CAROUSEL --- */}
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PropertyCard
            item={item}
            isFavorited={item.isSaved}
            onToggleFavorite={onToggleSave}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 8 }}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + 16}
      />
    </View>
  );
};