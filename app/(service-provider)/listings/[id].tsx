import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  Switch,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useGetMyListingsQuery, useUpdateListingMutation } from '@/features/service-provider/services/serviceProviderApi';
import { useToast } from '@/shared/hooks/useToast';

type CategoryType = 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';

const CATEGORIES: { id: CategoryType; label: string }[] = [
  { id: 'moving', label: 'Moving Company' },
  { id: 'cleaning', label: 'Cleaning Service' },
  { id: 'storage', label: 'Storage Facility' },
  { id: 'daycare', label: 'Daycare Center' },
  { id: 'school', label: 'School' },
];

export default function EditListingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const { data: listings = [], isLoading: loadingList } = useGetMyListingsQuery();
  const listing = listings.find((l) => l.id === id);
  const [updateListing, { isLoading }] = useUpdateListingMutation();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('moving');
  const [price, setPrice] = useState('');
  const [pricingType, setPricingType] = useState<'hourly' | 'fixed' | 'custom_quote'>('fixed');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const [isActive, setIsActive] = useState(true);
  const [loaded, setLoaded] = useState(false);

  // Prefill once the listing arrives (not again on refetch, so edits are kept).
  useEffect(() => {
    if (!listing || loaded) return;
    setTitle(listing.title);
    setCategory(listing.category as CategoryType);
    setPrice(String(Number(listing.price)));
    setPricingType(listing.pricingType as 'hourly' | 'fixed' | 'custom_quote');
    setLocation(listing.location ?? '');
    setDescription(listing.description);
    setIsActive(listing.isActive);
    setLoaded(true);
  }, [listing, loaded]);

  const canSubmit = loaded && title.trim() && price.trim() && description.trim() && !isLoading;

  async function handleSubmit() {
    if (!canSubmit) return;
    try {
      await updateListing({
        id: id as string,
        dto: {
        title: title.trim(),
        category,
        price: parseFloat(price) || 0,
        pricingType,
        location: location.trim() || undefined,
        description: description.trim(),
        isActive,
        },
      }).unwrap();

      toast.success('Saved', 'Service listing updated.');
      router.back();
    } catch {
      toast.error('Error', 'Could not update service listing.');
    }
  }

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={16} safeTop safeBottom>
      <View style={styles.container}>
        {/* Back and Header */}
        <View style={styles.navRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </Pressable>
          <Text style={styles.headerTitle}>Edit Service Listing</Text>
        </View>

        {loadingList ? (
          <ActivityIndicator color="#1E3A8A" style={{ marginVertical: 24 }} />
        ) : !listing ? (
          <Text style={styles.label}>Listing not found.</Text>
        ) : null}

        <View style={styles.activeRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.activeTitle}>{isActive ? 'Active' : 'Inactive'}</Text>
            <Text style={styles.activeHint}>
              Listings appear to families only while active and your account is verified with payouts set up.
            </Text>
          </View>
          <Switch value={isActive} onValueChange={setIsActive} />
        </View>

        <Text style={styles.label}>Select Category *</Text>
        <View style={styles.categoryRow}>
          {CATEGORIES.map((c) => {
            const isSelected = category === c.id;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCategory(c.id)}
                style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    isSelected && styles.categoryChipTextSelected,
                  ]}
                >
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Listing Title *</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. 3-Bedroom Full Move & Packing"
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />

        <View style={styles.twoCol}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>Price ($ USD) *</Text>
            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="150"
              placeholderTextColor="#94A3B8"
              keyboardType="decimal-pad"
              style={styles.input}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Pricing Type</Text>
            <View style={styles.typeRow}>
              {(['fixed', 'hourly', 'custom_quote'] as const).map((t) => (
                <Pressable
                  key={t}
                  onPress={() => setPricingType(t)}
                  style={[styles.typeChip, pricingType === t && styles.typeChipSelected]}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      pricingType === t && styles.typeChipTextSelected,
                    ]}
                  >
                    {t === 'custom_quote' ? 'Quote' : t}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <Text style={styles.label}>Service Location / Base</Text>
        <TextInput
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. Fort Liberty, NC / 50 mile radius"
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />

        <Text style={styles.label}>Detailed Description &amp; What's Included *</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Describe package details, equipment used, insurance, cancellation policy..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={4}
          style={[styles.input, styles.textArea]}
        />

        <Pressable
          disabled={!canSubmit}
          onPress={handleSubmit}
          style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitBtnText}>Save Changes</Text>
          )}
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
    marginTop: 10,
    textTransform: 'uppercase',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  categoryChip: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  categoryChipSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  categoryChipTextSelected: {
    color: '#1E3A8A',
    fontWeight: '700',
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  twoCol: {
    flexDirection: 'row',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 4,
    height: 46,
    alignItems: 'center',
  },
  typeChip: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  typeChipSelected: {
    backgroundColor: '#1E3A8A',
    borderColor: '#1E3A8A',
  },
  typeChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'capitalize',
  },
  typeChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  activeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  activeTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  activeHint: { fontSize: 12, color: '#64748B', marginTop: 2 },
  submitBtn: {
    marginTop: 24,
    height: 48,
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnDisabled: {
    backgroundColor: '#94A3B8',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
