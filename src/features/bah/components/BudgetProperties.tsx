import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '@/shared/theme/colors';

interface MiniProperty {
  id: string;
  name: string;
  price: number;
  location: string;
}

// Mock properties filtered by budget
const MOCK_MINI_PROPERTIES: MiniProperty[] = [
  { id: 'prop-1', name: 'Sunset Ridge Apts', price: 2450, location: 'Fort Sam Houston, TX' },
  { id: 'prop-2', name: 'Lakewood Family Home', price: 1850, location: 'Fort Bragg, NC' },
  { id: 'prop-3', name: 'Cedar Park Townhome', price: 2100, location: 'Fort Hood, TX' },
];

interface BudgetPropertiesProps {
  bahRate: number;
}

export function BudgetProperties({ bahRate }: BudgetPropertiesProps) {
  const router = useRouter();

  const affordable = MOCK_MINI_PROPERTIES.filter(
    (p) => p.price <= bahRate
  );

  if (affordable.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Properties matching your BAH</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {affordable.map((prop) => (
          <Pressable
            key={prop.id}
            style={styles.card}
            onPress={() => router.push(`/(military)/properties/${prop.id}` as any)}
          >
            <View style={styles.cardIcon}>
              <Ionicons name="home-outline" size={18} color={colors.primary} />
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
    marginTop: 20,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  scroll: {
    gap: 10,
  },
  card: {
    width: 220,
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 16,
    padding: 12,
    gap: 6,
  },
  cardIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(59,130,246,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    gap: 2,
  },
  cardName: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  cardLocation: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: colors.textSecondary,
  },
  cardPrice: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: colors.accent,
  },
});