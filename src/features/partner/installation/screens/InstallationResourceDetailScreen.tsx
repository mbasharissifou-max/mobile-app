// src/features/partner/installation/screens/InstallationResourceDetailScreen.tsx
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { HELPFUL_LINK_CONTENT } from '../constants/helpfulLinksContent';
import { colors } from '@/shared/theme/colors';

export default function InstallationResourceDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const content = id ? HELPFUL_LINK_CONTENT[id] : undefined;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
        {/* ── HEADER ── */}
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View style={styles.headerLeft}>
            <Pressable style={styles.backBtn} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={18} color="#163B73" />
            </Pressable>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {content ? content.label : 'Helpful Information'}
            </Text>
          </View>
        </View>

        {!content ? (
          <View style={styles.emptyState}>
            <Ionicons name="alert-circle-outline" size={28} color="#90A1B9" />
            <Text style={styles.emptyStateText}>
              We couldn't find that resource.
            </Text>
          </View>
        ) : (
          <>
            {/* ── ICON + SUMMARY ── */}
            <View style={styles.section}>
              <View style={styles.iconBadge}>
                <Ionicons name={content.icon} size={22} color={colors.primary} />
              </View>
              <Text style={styles.summary}>{content.summary}</Text>
            </View>

            {/* ── SECTIONS ── */}
            <View style={[styles.section, styles.sectionContentMargin]}>
              <View style={styles.cardsStack}>
                {content.sections.map((s) => (
                  <View key={s.heading} style={styles.card}>
                    <Text style={styles.cardHeading}>{s.heading}</Text>
                    <Text style={styles.cardBody}>{s.body}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
    flexShrink: 1,
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionContentMargin: {
    paddingTop: 8,
  },

  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#EFF4FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summary: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
  },

  cardsStack: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 8,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#163B73',
  },
  cardBody: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
    color: '#65748B',
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 12,
    paddingHorizontal: 32,
  },
  emptyStateText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#90A1B9',
    textAlign: 'center',
  },
});