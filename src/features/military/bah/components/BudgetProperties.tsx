// src/features/military/bah/components/BudgetProperties.tsx
import React from 'react';
import { useBrowsePropertiesQuery } from '../../properties/services/propertiesApi';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface MiniProperty {
  id: string;
  name: string;
  price: number;
  location: string;
}


interface BudgetPropertiesProps {
  bahRate: number;
  /** City of the duty station — homes are looked up there. */
  city?: string;
}

export function BudgetProperties({ bahRate, city }: BudgetPropertiesProps) {
  const router = useRouter();

  // Rent is stored in cents; the server applies both the budget and the location.
  const { data } = useBrowsePropertiesQuery({ maxRent: Math.round(bahRate * 100), city: city || undefined, pageSize: 10 });
  const affordable: MiniProperty[] = (data?.items ?? [])
    .map((p) => ({
      id: p.id,
      name: p.title,
      price: Math.round(p.baseRent / 100),
      location: `${p.city}, ${p.state}`,
    }))
    .slice(0, 10);

  if (affordable.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{city ? `Homes within your BAH in ${city}` : 'Properties matching your BAH'}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {affordable.map((prop) => (
          <Pressable
            key={prop.id}
            style={styles.card}
            onPress={() => router.push(`/(military)/properties/property-detail/${prop.id}` as any)}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="home-outline" size={18} color="#163B73" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName} numberOfLines={1}>{prop.name}</Text>
              <Text style={styles.cardLocation} numberOfLines={1}>{prop.location}</Text>
            </View>
            <Text style={styles.cardPrice}>${prop.price.toLocaleString()}/mo</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
    marginBottom: 12,
  },
  scroll: {
    gap: 10,
    paddingRight: 16, // Ensures last card shadow isn't clipped
  },
  card: {
    width: 220,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 12,
    gap: 6,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    gap: 2,
  },
  cardName: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
  },
  cardLocation: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: '#6B7A99',
  },
  cardPrice: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
  },
});