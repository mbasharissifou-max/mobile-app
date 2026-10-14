import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Linking,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import { colors } from '@/shared/theme/colors';
import { parseCmsBlocks, useCmsPage, useGetCmsPageQuery } from '@/features/cms/cmsApi';
import { useFAQ } from '../hooks/useFAQ';
import { FAQItem } from '../components/FAQItem';

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE_RE = /\+?\d[\d\s().-]{7,}\d/g;

const QUICK_LINKS = [
  { id: 'faq', icon: 'help-circle-outline', label: 'FAQ', route: '/(landlord)/profile/settings/faq' },
  { id: 'terms', icon: 'document-text-outline', label: 'Terms', route: '/(landlord)/profile/settings/terms' },
  { id: 'privacy', icon: 'shield-checkmark-outline', label: 'Privacy', route: '/(landlord)/profile/settings/privacy' },
  { id: 'about', icon: 'information-circle-outline', label: 'About', route: '/(landlord)/profile/settings/about' },
] as const;

export default function HelpCenterScreen() {
  const router = useRouter();
  const { faqs, openItemId, searchQuery, setSearchQuery, toggleItem } = useFAQ();

  // Content is managed from the admin dashboard (CMS "faq" and "contact" pages).
  const faqQuery = useGetCmsPageQuery('faq');
  const contactQuery = useGetCmsPageQuery('contact');
  const { refreshControl } = usePullToRefresh([faqQuery.refetch, contactQuery.refetch]);

  const contact = useCmsPage('contact');
  const contactInfo = useMemo(() => {
    if (!contact) return null;
    const emails = Array.from(new Set(contact.content.match(EMAIL_RE) ?? []));
    const phones = Array.from(new Set((contact.content.match(PHONE_RE) ?? []).map((p) => p.trim())));
    return { title: contact.title, blocks: parseCmsBlocks(contact.content), emails, phones };
  }, [contact]);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Help Center</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search help topics..."
              placeholderTextColor={colors.textSecondary}
              returnKeyType="search"
            />
            {searchQuery ? (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
              </Pressable>
            ) : null}
          </View>
        </View>

        {!searchQuery ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Links</Text>
            <View style={styles.topicGrid}>
              {QUICK_LINKS.map((link) => (
                <Pressable key={link.id} style={styles.topicCard} onPress={() => router.push(link.route as any)}>
                  <Ionicons name={link.icon as any} size={22} color={colors.primary} />
                  <Text style={styles.topicLabel}>{link.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {searchQuery ? `Results (${faqs.length})` : 'Frequently Asked Questions'}
          </Text>
          <View style={{ gap: 10 }}>
            {faqs.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openItemId === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
            {faqs.length === 0 ? (
              <Text style={styles.empty}>No help topics match "{searchQuery}".</Text>
            ) : null}
          </View>
        </View>

        {contactInfo && !searchQuery ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{contactInfo.title || 'Contact Support'}</Text>
            <View style={styles.contactCard}>
              {contactInfo.blocks.map((b, i) => (
                <Text key={i} style={b.kind === 'heading' ? styles.contactHeading : styles.contactText}>
                  {b.text}
                </Text>
              ))}
              {contactInfo.emails.map((email) => (
                <Pressable key={email} style={styles.contactBtn} onPress={() => Linking.openURL(`mailto:${email}`)}>
                  <Ionicons name="mail-outline" size={16} color="#FFFFFF" />
                  <Text style={styles.contactBtnText}>{email}</Text>
                </Pressable>
              ))}
              {contactInfo.phones.map((phone) => (
                <Pressable
                  key={phone}
                  style={[styles.contactBtn, styles.contactBtnAlt]}
                  onPress={() => Linking.openURL(`tel:${phone.replace(/[^\d+]/g, '')}`)}
                >
                  <Ionicons name="call-outline" size={16} color={colors.primary} />
                  <Text style={[styles.contactBtnText, { color: colors.primary }]}>{phone}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  searchContainer: { paddingHorizontal: 20, marginBottom: 20 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 14, paddingHorizontal: 12, height: 44, gap: 8 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.textPrimary, paddingVertical: 0 },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginBottom: 12 },
  topicGrid: { flexDirection: 'row', gap: 10 },
  topicCard: { flex: 1, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 6 },
  topicLabel: { fontSize: 12, fontFamily: 'Inter_500Medium', color: colors.textPrimary },
  empty: { fontSize: 13, fontFamily: 'Inter_400Regular', color: colors.textSecondary, textAlign: 'center', paddingVertical: 20 },
  contactCard: { backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 14, padding: 14, gap: 10 },
  contactHeading: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  contactText: { fontSize: 13, lineHeight: 20, fontFamily: 'Inter_400Regular', color: colors.textSecondary },
  contactBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 12 },
  contactBtnAlt: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.primary },
  contactBtnText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
});
