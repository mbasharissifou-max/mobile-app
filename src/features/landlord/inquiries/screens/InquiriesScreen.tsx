import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useInquiries } from '../hooks/useInquiries';
import { InquiryStatus } from '../types/inquiry.types';
import InquiryCard from '../components/InquiryCard';
import InquiryCardSkeleton from '../components/InquiryCard.skeleton';

const TABS: { id: InquiryStatus; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'rejected', label: 'Rejected' },
];

export default function InquiriesScreen() {
  const insets = useSafeAreaInsets();
  const { loading, activeTab, filteredInquiries, setActiveTab, handleAccept, handleReject, handleChat } = useInquiries();
  const [searchQuery, setSearchQuery] = useState('');

  const searchedInquiries = filteredInquiries.filter(inquiry => 
    inquiry.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inquiry.propertyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, marginBottom: 12 }}>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Tenant Inquiries</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, gap: 8, marginBottom: 12 }}>
            <Ionicons name="search-outline" size={18} color={colors.textMuted} />
            <TextInput 
              placeholder="Search inquiries..." 
              placeholderTextColor={colors.textMuted} 
              style={{ flex: 1, fontSize: 14, color: colors.textPrimary }}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <Pressable key={tab.id} onPress={() => setActiveTab(tab.id)} style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, backgroundColor: isActive ? colors.primary : colors.surfaceAlt }}>
                  <Text style={{ color: isActive ? '#FFFFFF' : colors.textSecondary, fontWeight: '600', fontSize: 13 }}>{tab.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {loading ? (
            <>{[0, 1, 2].map((i) => <InquiryCardSkeleton key={i} />)}</>
          ) : searchedInquiries.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Text style={{ color: colors.textSecondary, fontSize: 15 }}>No {activeTab} inquiries</Text>
            </View>
          ) : (
            searchedInquiries.map((inq) => (
              <InquiryCard key={inq.id} inquiry={inq} onAccept={() => handleAccept(inq.id)} onReject={() => handleReject(inq.id)} onChat={() => handleChat(inq)} />
            ))
          )}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}