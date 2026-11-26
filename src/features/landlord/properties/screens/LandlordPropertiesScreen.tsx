// src/features/landlord/properties/screens/LandlordPropertiesScreen.tsx

import { apiErrorMessage } from '@/store/apiError';
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useMyProperties } from '../hooks/useMyProperties';
import { STATUS_TABS, EMPTY_MESSAGES } from '../constants/propertyData';
import { useToast } from '../../../../shared/hooks/useToast';
import PropertiesScreenHeader from '../components/PropertiesScreenHeader';
import StatusTabRow from '../components/StatusTabRow';
import LandlordPropertyCard from '../components/LandlordPropertyCard';
import LandlordPropertyCardSkeleton from '../components/LandlordPropertyCard.skeleton';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';

export default function LandlordPropertiesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const {
    loading,
    activeTab,
    filteredProperties,
    handleTabChange,
    handleDelete,
    handleDuplicate,
    handleShare,
    refetch,
  } = useMyProperties();
  const { refreshControl } = usePullToRefresh(refetch);

  const onDuplicate = async (id: string) => {
    try {
      await handleDuplicate(id);
      toast.success('Property duplicated', 'A copy was saved as a Draft.');
    } catch (e) {
      toast.error('Could not duplicate the property', apiErrorMessage(e, 'Please try again.'));
    }
  };

  // Listing waiting for delete confirmation. The target is kept after the modal
  // closes so its text doesn't blank out during the slide-out animation.
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const onDelete = (id: string, title: string) => {
    setDeleteTarget({ id, title });
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setShowDeleteConfirm(false);
    if (!deleteTarget) return;
    const { id, title } = deleteTarget;
    try {
      await handleDelete(id);
      toast.success('Listing deleted', `"${title}" was removed.`);
    } catch (e) {
      toast.error('Could not delete the listing', apiErrorMessage(e, 'Please try again.'));
    }
  };

  const onShare = async (id: string) => {
    try {
      await handleShare(id);
    } catch (e) {
      toast.error('Could not share', apiErrorMessage(e, 'Please try again.'));
    }
  };

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      {/* ── Scrollable body ─────────────────────────────── */}
      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: insets.bottom + 120,
          },
        ]}
      >
        {/* ── Header ────────────────────────────────────── */}
        <PropertiesScreenHeader />

        {/* ── Tab strip ─────────────────────────────────── */}
        <View style={styles.tabWrap}>
          <StatusTabRow
            activeTab={activeTab}
            onTabChange={handleTabChange}
            tabs={STATUS_TABS}
          />
        </View>

        {/* ── Card list ─────────────────────────────────── */}
        <View style={styles.list}>
          {loading ? (
            [0, 1, 2].map((i) => (
              <LandlordPropertyCardSkeleton key={i} />
            ))
          ) : filteredProperties.length === 0 ? (
            <EmptyState message={EMPTY_MESSAGES[activeTab]} />
          ) : (
            filteredProperties.map((prop) => (
              <LandlordPropertyCard
                key={prop.id}
                property={prop}
                onView={() =>
                  router.push(
                    `/(landlord)/properties/${prop.id}` as any,
                  )
                }
                onEdit={() =>
                  router.push(
                    `/(landlord)/properties/add-property?id=${prop.id}&mode=edit` as any,
                  )
                }
                onDelete={() => onDelete(prop.id, prop.title)}
                onDuplicate={() => onDuplicate(prop.id)}
                onShare={() => onShare(prop.id)}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* ── FAB ─────────────────────────────────────────── */}
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.fab,
          {
            bottom: insets.bottom + 96,
          },
        ]}
      >
        <Pressable
          onPress={() =>
            router.push('/(landlord)/properties/add-property' as any)
          }
          style={styles.fabInner}
        >
          <Ionicons name="add" size={18} color="#FFFFFF" />

          <Text style={styles.fabText}>Add</Text>

          <Text style={styles.fabText}>Property</Text>
        </Pressable>
      </LinearGradient>

      {/* ── Delete confirmation (same modal as Sign Out) ─── */}
      <ConfirmModal
        visible={showDeleteConfirm}
        title="Delete Listing?"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title ?? 'this listing'}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        icon="trash-outline"
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={confirmDelete}
      />
    </ScreenWrapper>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <View style={styles.emptyWrap}>
      <Ionicons
        name="home-outline"
        size={48}
        color="#6B7FA3"
      />

      <Text style={styles.emptyText}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  /* ─────────────────────────────────────────────
     Scroll
  ───────────────────────────────────────────── */

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
  },

  /* ─────────────────────────────────────────────
     Tabs
  ───────────────────────────────────────────── */

  tabWrap: {
    marginBottom: 16,
  },

  /* ─────────────────────────────────────────────
     Property list
  ───────────────────────────────────────────── */

  list: {
    gap: 16,
  },

  /* ─────────────────────────────────────────────
     Empty state
  ───────────────────────────────────────────── */

  emptyWrap: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },

  emptyText: {
    color: '#6B7FA3',
    fontSize: 15,
    textAlign: 'center',
    maxWidth: 260,
  },

  /* ─────────────────────────────────────────────
     FAB
  ───────────────────────────────────────────── */

  fab: {
    position: 'absolute',
    right: 20,
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 24,

    elevation: 10,
  },

  fabInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    paddingVertical: 14,
    paddingHorizontal: 20,
  },

  fabText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
});
