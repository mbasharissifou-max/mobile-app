// src/features/partner/resources/screens/PartnerResourcesScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import ResourceCard from '../components/ResourceCard';
import ResourceCardSkeleton from '../components/ResourceCard.skeleton';
import ResourceFilterChips from '../components/ResourceFilterChips';
import { useResources } from '../hooks/useResources';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { useToast } from '@/shared/hooks/useToast';
import { extractErrorMessage } from '@/shared/utils/apiError';
import type { PartnerResource } from '../types/resource.types';

export default function PartnerResourcesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    resources,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    deleteResource,
    deleting,
    refetch,
  } = useResources();
  const toast = useToast();
  const [toDelete, setToDelete] = useState<PartnerResource | null>(null);
  const { refreshControl } = usePullToRefresh(refetch);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleView = (res: PartnerResource) => {
    router.push(`/(partner)/resources/${res.id}` as any);
  };

const handleEdit = (res: PartnerResource) => {
  router.push(`/(partner)/resources/edit/${res.id}` as any);
};
  const handleShare = async (res: PartnerResource) => {
    const lines = [res.title, res.phone, res.address, res.url].filter(Boolean);
    try {
      await Share.share({ title: res.title, message: lines.join('\n') });
    } catch (_) {}
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteResource(toDelete.id);
      toast.success('Resource deleted', `"${toDelete.title}" was removed.`);
      setToDelete(null);
    } catch (e) {
      toast.error('Could not delete resource', extractErrorMessage(e, 'Please try again.'));
      setToDelete(null);
    }
  };

  // ── Render item ───────────────────────────────────────────────────────────
  const renderItem = ({ item }: { item: PartnerResource }) => (
    <ResourceCard
      resource={item}
      onView={() => handleView(item)}
      onEdit={() => handleEdit(item)}
      onShare={() => handleShare(item)}
      onDelete={() => setToDelete(item)}
    />
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Resources</Text>
        <Pressable
          style={styles.addBtn}
          onPress={() => router.push('/(partner)/resources/create' as any)}
        >
          <Ionicons name="add" size={16} color="#163B73" />
        </Pressable>
      </View>

      {/* ── Search ── */}
      <View style={styles.searchMargin}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={14} color="#90A1B9" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search resources…"
            placeholderTextColor="#90A1B9"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* ── Category chips ── */}
      <View style={styles.chipsMargin}>
        <ResourceFilterChips
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </View>

      {/* ── List ── */}
      {loading ? (
        <View style={styles.listContent}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={i > 0 ? styles.cardMargin : undefined}>
              <ResourceCardSkeleton />
            </View>
          ))}
        </View>
      ) : error ? (
        <View style={styles.empty}>
          <Ionicons name="cloud-offline-outline" size={40} color="#90A1B9" />
          <Text style={styles.emptyText}>{error}</Text>
          <Pressable onPress={refetch}>
            <Text style={styles.retryText}>Tap to retry</Text>
          </Pressable>
        </View>
      ) : resources.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="cube-outline" size={40} color="#90A1B9" />
          <Text style={styles.emptyText}>
            {searchQuery || activeCategory !== 'All'
              ? 'No resources match your filters'
              : 'No resources yet. Tap + to add one.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={resources}
          refreshControl={refreshControl}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + 96 },
          ]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
      <ConfirmModal
        visible={!!toDelete}
        title="Delete resource?"
        message={`"${toDelete?.title ?? ''}" will be removed for everyone. This can't be undone.`}
        confirmLabel={deleting ? 'Deleting…' : 'Delete'}
        cancelLabel="Cancel"
        icon="trash-outline"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
    lineHeight: 24,
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  // ── Search ────────────────────────────────────────────────────────────────
  searchMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    lineHeight: 16,
    padding: 0,
  },

  // ── Chips ─────────────────────────────────────────────────────────────────
  chipsMargin: {
    paddingTop: 16,
  },

  // ── List ─────────────────────────────────────────────────────────────────
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  separator: {
    height: 12,
  },
  cardMargin: {
    marginTop: 12,
  },

  // ── Empty ─────────────────────────────────────────────────────────────────
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  retryText: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: '#275DAD',
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
  },
});
