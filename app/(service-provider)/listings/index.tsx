import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Alert,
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

export default function MyListingsScreen() {
  const router = useRouter();
  const toast = useToast();
  const { data: listings = [], isLoading, refetch } = useGetMyListingsQuery();
  const [updateListing] = useUpdateListingMutation();
  const [deleteListing] = useDeleteListingMutation();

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
    Alert.alert(
      'Delete Listing',
      `Are you sure you want to delete "${item.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteListing(item.id).unwrap();
              toast.success('Deleted', 'Listing removed.');
            } catch {
              toast.error('Error', 'Could not delete listing.');
            }
          },
        },
      ],
    );
  }

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom={false}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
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
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#1E3A8A" />
          </View>
        ) : listings.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="pricetags-outline" size={40} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No service listings yet</Text>
            <Text style={styles.emptySub}>
              Create your first listing to start receiving booking requests.
            </Text>
            <Pressable
              onPress={() => router.push(ROUTES.SERVICE_PROVIDER.CREATE_LISTING as any)}
              style={styles.emptyBtn}
            >
              <Text style={styles.emptyBtnText}>Create Listing</Text>
            </Pressable>
          </View>
        ) : (
          listings.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{item.category}</Text>
                </View>
                <View
                  style={[
                    styles.activeBadge,
                    item.isActive ? styles.badgeActive : styles.badgeInactive,
                  ]}
                >
                  <Text style={styles.activeBadgeText}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </Text>
                </View>
              </View>

              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.cardPrice}>${Number(item.price).toFixed(2)}</Text>
                  <Text style={styles.cardPricingType}>
                    {item.pricingType.toUpperCase()}
                  </Text>
                </View>

                <View style={styles.actionsRow}>
                  <Pressable
                    onPress={() => handleToggleActive(item)}
                    style={styles.actionIconBtn}
                  >
                    <Ionicons
                      name={item.isActive ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color="#475569"
                    />
                  </Pressable>
                  <Pressable
                    onPress={() => handleDelete(item)}
                    style={[styles.actionIconBtn, { backgroundColor: '#FEE2E2' }]}
                  >
                    <Ionicons name="trash-outline" size={20} color="#DC2626" />
                  </Pressable>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100,
  },
  center: {
    paddingVertical: 50,
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E3A8A',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    gap: 4,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  emptyBtn: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  emptyBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E3A8A',
    textTransform: 'uppercase',
  },
  activeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeActive: {
    backgroundColor: '#D1FAE5',
  },
  badgeInactive: {
    backgroundColor: '#F1F5F9',
  },
  activeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E293B',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  cardDescription: {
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
  cardPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  cardPricingType: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
