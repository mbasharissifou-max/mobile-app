// src/features/military/properties/components/detail/NearbyResourcesSection.tsx
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import type { NearbyResource } from '../../types/property.types';

interface NearbyResourcesSectionProps {
  resources: NearbyResource[];
}

function ResourceTile({ resource }: { resource: NearbyResource }) {
  return (
    <Pressable
      style={styles.tile}
      onPress={() => {
        if (resource.lat != null && resource.lng != null) {
          Linking.openURL(`https://maps.google.com/?q=${resource.lat},${resource.lng}`).catch(() => {});
        }
      }}
    >
      <Text style={styles.emoji}>{resource.emoji}</Text>
      <Text style={styles.tileName} numberOfLines={2}>
        {resource.name}
      </Text>
      <Text style={styles.tileType}>{resource.type}</Text>
      <View style={styles.tileBottom}>
        <Text style={styles.tileDistance}>{resource.distanceMi} mi</Text>
        {resource.rating > 0 ? (
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={10} color="#F4C542" />
            <Text style={styles.tileRating}>{resource.rating}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

export function NearbyResourcesSection({ resources }: NearbyResourcesSectionProps) {
  if (!resources?.length) return null;

  return (
    <SectionBlock label="Nearby Resources" withCard={false}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {resources.map((r) => (
          <ResourceTile key={r.name} resource={r} />
        ))}
      </ScrollView>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 4,
    gap: 12,
  },
  tile: {
    width: 128,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 24,
    lineHeight: 32,
  },
  tileName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 14,
    color: '#1E2939',
    marginTop: 4,
  },
  tileType: {
    fontFamily: 'Inter_500Medium',
    fontSize: 9,
    lineHeight: 14,
    color: '#99A1AF',
    marginTop: 2,
  },
  tileBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  tileDistance: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    color: '#163B73',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  tileRating: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    lineHeight: 15,
    color: '#D08700',
  },
});
