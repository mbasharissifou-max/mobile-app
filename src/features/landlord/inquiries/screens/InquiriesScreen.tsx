// src/features/landlord/inquiries/screens/InquiriesScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { useInquiries } from '../hooks/useInquiries';
import { InquiryStatus } from '../types/inquiry.types';
import InquiryCard from '../components/InquiryCard';
import InquiryCardSkeleton from '../components/InquiryCard.skeleton';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import { EmptyState } from '@/shared/components/ui/EmptyState';

// Figma shows 5 tabs: All, New, Accepted, Pending, Rejected
type TabFilter = 'all' | InquiryStatus | 'pending';

const TABS: { id: TabFilter; label: string }[] = [
  { id: 'all',      label: 'All' },
  { id: 'new',      label: 'New' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'pending',  label: 'Pending' },
  { id: 'rejected', label: 'Rejected' },
];

export default function InquiriesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    loading,
    activeTab,
    filteredInquiries,
    setActiveTab,
    handleAccept,
    handleReject,
    handleChat,
    rejectTarget,
    confirmReject,
    cancelReject,
    refetch,
  } = useInquiries();
  const { refreshControl } = usePullToRefresh(refetch);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTabFilter, setActiveTabFilter] = useState<TabFilter>('all');

const handleTabChange = (tab: TabFilter) => {
  setActiveTabFilter(tab);
  
  if (tab === 'new' || tab === 'accepted' || tab === 'rejected') {
    setActiveTab(tab);
  }
};

  const searchedInquiries = filteredInquiries.filter(
    (inquiry) =>
      inquiry.militaryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.propertyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Background gradient — exact Figma spec: 160deg */}
      <LinearGradient
        colors={['#FAFBFC', '#F0F6FF', '#F5F8FC']}
        locations={[0.0849, 0.5, 0.9151]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        {/* Header — Figma: padding 48px top 20px sides 16px bottom, has back button */}
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
         <Pressable
  onPress={() => router.replace('/(landlord)')}
  style={styles.backBtn}
>
  <Ionicons name="arrow-back" size={18} color="#163B73" />
</Pressable>
          <Text style={styles.title}>Military Inquiries</Text>
        </View>

        {/* Search — Figma: rgba(255,255,255,0.85), border rgba(22,59,115,0.1), shadow 0 8 32 */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={16} color="#6B7FA3" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search inquiries..."
              placeholderTextColor="rgba(26,42,58,0.5)"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Tab chips — Figma: scrollable row, active=gradient, inactive=white+border */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}
          >
            {TABS.map((tab) => {
              const isActive = activeTabFilter === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  style={[styles.tabChip, isActive && styles.tabChipActive]}
                  onPress={() => handleTabChange(tab.id)}
                >
                  {isActive ? (
                    <LinearGradient
                      colors={['#163B73', '#275DAD']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.tabGradient}
                    >
                      <Text style={[styles.tabLabel, styles.tabLabelActive]}>
                        {tab.label}
                      </Text>
                    </LinearGradient>
                  ) : (
                    <Text style={styles.tabLabel}>{tab.label}</Text>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* List — always a FlatList so pull-to-refresh works while loading / empty too */}
        <FlatList
          data={loading ? [] : searchedInquiries}
          refreshControl={refreshControl}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <InquiryCard
              inquiry={item}
              onAccept={() => void handleAccept(item.id)}
              onReject={() => handleReject(item)}
              onChat={() => handleChat(item)}
            />
          )}
          ListEmptyComponent={
            loading ? (
              <View style={{ gap: 16 }}>
                {[0, 1, 2].map((i) => <InquiryCardSkeleton key={i} />)}
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <EmptyState
                  icon="document-text-outline"
                  title="No inquiries found"
                  subtitle="Inquiries from military families will appear here"
                />
              </View>
            )
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          alwaysBounceVertical
        />
      </View>
      <ConfirmModal
        visible={!!rejectTarget}
        title="Decline inquiry"
        message={`Decline ${rejectTarget?.militaryName ?? 'this family'}'s inquiry for ${rejectTarget?.propertyName ?? 'this property'}? They will be notified and this cannot be undone.`}
        confirmLabel="Decline"
        cancelLabel="Cancel"
        icon="close-circle-outline"
        variant="danger"
        onConfirm={confirmReject}
        onCancel={cancelReject}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
  },

  // Header — Figma: row, back button + title, padded
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
    backgroundColor: 'transparent',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderWidth: 1.17,
    borderColor: 'rgba(22,59,115,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#1A2A3A',
    lineHeight: 28,
  },

  // Search section — Figma: paddingBottom 12, paddingHorizontal 20
  searchSection: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(22,59,115,0.1)',
    borderRadius: 20,
    shadowColor: 'rgba(22,59,115,1)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#1A2A3A',
    padding: 0,
  },

  // Tabs — Figma: row, gap 8, pill shape, h ~30
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingBottom: 4,
  },
  tabChip: {
    height: 30,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1.17,
    borderColor: 'rgba(22,59,115,0.1)',
  },
  tabChipActive: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  tabGradient: {
    paddingHorizontal: 14,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 999,
  },
  tabLabel: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#6B7FA3',
    paddingHorizontal: 14,
    lineHeight: 16,
  },
  tabLabelActive: {
    color: '#FFFFFF',
    paddingHorizontal: 0,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 112,
    gap: 16,
  },
  emptyContainer: {
    paddingTop: 60,
    justifyContent: 'center',
  },
});