import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetMyListingsQuery,
  useUpdateListingMutation,
  useDeleteListingMutation,
  type ServiceListing,
} from '@/features/service-provider/services/serviceProviderApi';
import { ROUTES } from '@/constants/routes';
import { useToast } from '@/shared/hooks/useToast';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import ServiceListingCardSkeleton from '@/features/service-provider/components/ServiceListingCard.skeleton';

export default function MyListingsScreen() {
  const router = useRouter();
  const toast = useToast();
  const { data: listings = [], isLoading, refetch } = useGetMyListingsQuery();
  const [updateListing] = useUpdateListingMutation();
  const [deleteListing] = useDeleteListingMutation();
  const [listingToDelete, setListingToDelete] = useState<ServiceListing | null>(null);

  async function handleToggleActive(item: ServiceListing) {
    try {
      await updateListing({
        id: item.id,
        dto: { isActive: !item.isActive },
      }).unwrap();
      toast.success('Updated', `Listing ${item.isActive ? 'deactivated' : 'activated'}.`);
    } catch {
      toast.error('Error', 'Could not update listing.');
    }
  }

  function handleDelete(item: ServiceListing) {
    setListingToDelete(item);
  }

  return (
    <ScreenWrapper
      scrollable
      onRefresh={refetch}
      contentPadding={16}
      safeTop
      safeBottom={false}
    >
      <View style={[styles.container, { paddingBottom: 100 }]}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>My Service Listings</Text>
            <Text style={styles.subtitle}>
              Manage your services published to military families.
            </Text>
          </View>
          <Pressable
            onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
            style={styles.addBtn}
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add</Text>
          </Pressable>
        </View>

        {isLoading ? (
          <View style={{ gap: 4, marginTop: 4 }}>
            <ServiceListingCardSkeleton />
            <ServiceListingCardSkeleton />
            <ServiceListingCardSkeleton />
          </View>
        ) : listings.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="pricetag-outline" size={32} color="#94A3B8" />
            </View>
            <Text style={styles.emptyTitle}>No listings created yet</Text>
            <Text style={styles.emptySub}>
              Publish your first moving, cleaning, storage, or childcare service to reach military families relocating to your area.
            </Text>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
              style={styles.emptyActionBtn}
            >
              <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
              <Text style={styles.emptyActionBtnText}>Create Listing</Text>
            </Pressable>
          </View>
        ) : (
          listings.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.LISTING_DETAILS(item.id) as any)}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.listingTitle}>{item.title}</Text>
                  <Text style={styles.categoryBadge}>{item.category.toUpperCase()}</Text>
                </View>
                <Pressable
                  onPress={() => handleToggleActive(item)}
                  style={[
                    styles.statusPill,
                    item.isActive ? styles.statusActive : styles.statusInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusPillText,
                      { color: item.isActive ? '#059669' : '#64748B' },
                    ]}
                  >
                    {item.isActive ? 'Active' : 'Inactive'}
                  </Text>
                </Pressable>
              </View>

              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>

              {item.approvalStatus === 'pending' && (
                <Text style={{ color: '#B45309', fontSize: 12, marginTop: 6 }}>
                  Pending review. Families can't see this listing yet.
                </Text>
              )}
              {item.approvalStatus === 'rejected' && (
                <Text style={{ color: '#B91C1C', fontSize: 12, marginTop: 6 }}>
                  Needs changes{item.rejectionReason ? `: ${item.rejectionReason}` : '.'} Edit it to resubmit.
                </Text>
              )}

              <View style={styles.priceRow}>
                <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
                <Text style={styles.pricingType}>/ {item.pricingType}</Text>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.locationWrap}>
                  <Ionicons name="location-outline" size={13} color="#64748B" />
                  <Text style={styles.locationText}>
                    {item.location || 'Local Base & Region'}
                  </Text>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    onPress={() => router.push(ROUTES.SERVICE_PROVIDER.LISTING_DETAILS(item.id) as any)}
                    style={styles.delBtn}
                    accessibilityLabel="Edit listing"
                  >
                    <Ionicons name="create-outline" size={16} color="#163B73" />
                  </Pressable>
                  <Pressable onPress={() => handleDelete(item)} style={styles.delBtn}>
                    <Ionicons name="trash-outline" size={16} color="#DC2626" />
                  </Pressable>
                </View>
              </View>
            </Pressable>
          ))
        )}
      </View>
      <ConfirmModal
        visible={!!listingToDelete}
        title="Delete Listing"
        message={`Are you sure you want to delete "${listingToDelete?.title || 'this listing'}"? This action cannot be undone.`}
        confirmLabel="Delete Listing"
        cancelLabel="Keep Listing"
        icon="trash-outline"
        variant="danger"
        onConfirm={async () => {
          if (!listingToDelete) return;
          try {
            await deleteListing(listingToDelete.id).unwrap();
            toast.success('Deleted', 'Listing removed.');
          } catch {
            toast.error('Error', 'Could not delete listing.');
          } finally {
            setListingToDelete(null);
          }
        }}
        onCancel={() => setListingToDelete(null)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#163B73',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 4,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 12,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  emptyActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#163B73',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
    marginTop: 20,
  },
  emptyActionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  categoryBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusActive: {
    backgroundColor: '#ECFDF5',
  },
  statusInactive: {
    backgroundColor: '#F1F5F9',
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    color: '#475569',
    marginTop: 8,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: '#163B73',
  },
  pricingType: {
    fontSize: 12,
    color: '#64748B',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  locationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  locationText: {
    fontSize: 12,
    color: '#64748B',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  delBtn: {
    padding: 6,
  },
});
