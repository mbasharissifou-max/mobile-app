import React from 'react';
import { View, Text, Pressable, Image, FlatList, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Property, IoniconName } from '../types/home.types';
import { FEATURED_PROPERTIES } from '../constants/dashboardData';
import { SectionHeader } from '../../../shared/components/layout/SectionHeader';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;

const StatItem = ({ icon, label, sc }: { icon: IoniconName; label: string; sc: number }) => (
  <View className="flex-row items-center" style={{ gap: 4 * sc }}>
    <Ionicons name={icon} size={14 * sc} color="#6A7282" />
    <Text className="text-text-secondary text-xs font-medium">{label}</Text>
  </View>
);

const PropertyCard = ({ item }: { item: Property }) => (
  <Pressable 
    className="bg-surface rounded-3xl overflow-hidden mr-4 border border-border"
    style={{ width: CARD_WIDTH }}
  >
    <Image 
      source={{ uri: item.image }} 
      className="w-full h-40" 
      resizeMode="cover"
    />
    {item.verified && (
      <View className="absolute top-3 right-3 bg-success/90 px-2 py-1 rounded-full flex-row items-center" style={{ gap: 4 }}>
        <Ionicons name="shield-checkmark" size={12} color="white" />
        <Text className="text-white text-[10px] font-bold uppercase">Verified</Text>
      </View>
    )}
    <View className="p-4">
      <Text className="text-lg font-bold text-text-primary">{item.name}</Text>
      <Text className="text-sm text-text-secondary mb-3">{item.location}</Text>
      
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-primary font-bold text-lg">{item.price}<Text className="text-text-muted text-xs font-normal">/mo</Text></Text>
        <Text className="text-text-muted text-xs">{item.distance}</Text>
      </View>

      <View className="flex-row justify-between border-t border-border pt-3">
        <StatItem icon="bed-outline" label={item.beds} sc={1} />
        <StatItem icon="water-outline" label={item.baths} sc={1} />
        <StatItem icon="resize-outline" label="1,200 sqft" sc={1} />
      </View>
    </View>
  </Pressable>
);

export const FeaturedProperties = () => {
  return (
    <View className="mb-6">
      <SectionHeader title="Featured Properties" actionLabel="See All" onAction={() => {}} />
      <FlatList
        data={FEATURED_PROPERTIES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PropertyCard item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + 16}
      />
    </View>
  );
};