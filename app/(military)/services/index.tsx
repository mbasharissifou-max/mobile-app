import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useGetServicesQuery } from '@/features/marketplace/services/marketplaceApi';

type CategoryFilter = 'all' | 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';

const CATEGORIES: { id: CategoryFilter; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { id: 'all', label: 'All Services', icon: 'apps-outline' },
  { id: 'moving', label: 'Moving Companies', icon: 'car-outline' },
  { id: 'cleaning', label: 'Cleaning Services', icon: 'sparkles-outline' },
  { id: 'storage', label: 'Storage Facilities', icon: 'cube-outline' },
  { id: 'daycare', label: 'Daycare Centers', icon: 'happy-outline' },
  { id: 'school', label: 'Schools & Tutoring', icon: 'school-outline' },
];

export default function ServicesMarketplaceScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');

  const { data: services = [], isLoading, refetch } = useGetServicesQuery({
    category: selectedCategory === 'all' ? undefined : selectedCategory,
    search: search.trim() || undefined,
  });

  return (
    <ScreenWrapper
      scrollable
      onRefresh={refetch}
      contentPadding={16}
      safeTop
      safeBottom={false}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Services Marketplace</Text>
            <Text style={styles.subtitle}>
              Verified providers supporting military families during PCS and relocation.
            </Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#94A3B8" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search movers, cleaners, storage, daycare..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </Pressable>
          )}
        </View>

        {/* Horizontal Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
              >
                <Ionicons
                  name={cat.icon}
                  size={16}
                  color={isSelected ? '#1E3A8A' : '#64748B'}
                />
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextSelected,
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Results */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>
            {services.length} {services.length === 1 ? 'Service' : 'Services'} Available
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#1E3A8A" />
          </View>
        ) : services.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="search-outline" size={36} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No services found</Text>
            <Text style={styles.emptySub}>
              Try searching a different category or clear filters.
            </Text>
          </View>
        ) : (
          services.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(`/(military)/services/${item.id}` as any)}
              style={styles.serviceCard}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.badgeWrap}>
                  <Text style={styles.badgeText}>{item.category.toUpperCase()}</Text>
                </View>
                <View style={styles.ratingBox}>
                  <Ionicons name="star" size={14} color="#D97706" />
                  <Text style={styles.ratingText}>
                    {Number(item.provider?.rating || 5).toFixed(1)}
                  </Text>
                </View>
              </View>

              <Text style={styles.serviceTitle}>{item.title}</Text>
              <Text style={styles.providerName}>
                by {item.provider?.businessName || 'Verified Provider'}
              </Text>

              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.cardFooter}>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={14} color="#64748B" />
                  <Text style={styles.locationText} numberOfLines={1}>
                    {item.location || item.provider?.city || 'Local Base & Nationwide'}
                  </Text>
                </View>
                <View style={styles.priceCol}>
                  <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
                  <Text style={styles.priceType}>{item.pricingType}</Text>
                </View>
              </View>
            </Pressable>
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    marginTop: 6,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
  },
  categoryScroll: {
    gap: 8,
    paddingBottom: 6,
    marginBottom: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  categoryChipSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  categoryTextSelected: {
    color: '#1E3A8A',
    fontWeight: '700',
  },
  resultsHeader: {
    marginBottom: 12,
  },
  resultsCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  center: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 10,
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeWrap: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  providerName: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 2,
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 10,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    maxWidth: '65%',
  },
  locationText: {
    fontSize: 11,
    color: '#64748B',
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  priceType: {
    fontSize: 10,
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
});
