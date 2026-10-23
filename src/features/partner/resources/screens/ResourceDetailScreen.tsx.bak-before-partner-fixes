// src/features/partner/resources/screens/ResourceDetailScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useDeletePartnerResourceMutation, useListPartnerResourcesQuery } from '../services/partnerResourcesApi';
import { mapPartnerResource } from '../hooks/resourceMappers';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

// ── Optional extras the detail view uses when present on the resource ────────
interface Review {
  name: string;
  rating: number;
  comment: string;
}

interface ResourceHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

interface ContactRowData {
  key: string;
  icon: IoniconName;
  label: string;
  value?: string;
  onPress: () => void;
}

interface DetailResource {
  id: string;
  title: string;
  category: string;
  address?: string;
  phone?: string;
  website?: string;
  isVerified?: boolean;
  image?: string | number; // URI string or require()'d asset
  hours?: ResourceHours;
  reviews?: Review[];
}

// ── Figma defaults (used when the resource record doesn't provide the field) ─
const DEFAULT_HOURS: ResourceHours = {
  weekdays: '8:00 AM – 5:00 PM',
  saturday: '9:00 AM – 1:00 PM',
  sunday: 'Closed',
};

const DEFAULT_REVIEWS: Review[] = [
  { name: 'Rodriguez, Maria', rating: 5, comment: 'Excellent service, very military-family friendly.' },
  { name: 'Johnson, Kyle', rating: 4, comment: 'Great facility, wait times can be long during PCS' },
];

function getInitials(name: string): string {
  const parts = name.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  }
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join('')
    .toUpperCase();
}

// ─────────────────────────────────────────────────────────────────────────────
// Screen
// ─────────────────────────────────────────────────────────────────────────────
export default function ResourceDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: listData, refetch } = useListPartnerResourcesQuery();
  const { refreshControl } = usePullToRefresh(refetch);
  const apiResource = (listData?.items ?? []).find((r) => r.id === id);
  const resource = (apiResource ? mapPartnerResource(apiResource) : undefined) as DetailResource | undefined;
  const [deleteResource] = useDeletePartnerResourceMutation();

  if (!resource) {
    return (
      <ScreenWrapper paddingHorizontal={20} safeTop={false} safeBottom={false}>
        <Text style={styles.notFoundText}>Resource not found.</Text>
      </ScreenWrapper>
    );
  }

  const hours = resource.hours ?? DEFAULT_HOURS;
  const reviews = resource.reviews ?? DEFAULT_REVIEWS;

  const phoneValue = resource.phone?.trim() || undefined;
  const websiteValue = resource.website?.trim() || undefined;
  const addressValue = resource.address?.trim() || undefined;

const contactRows: ContactRowData[] = [
  {
    key: 'phone',
    icon: 'call-outline' as IoniconName,
    label: 'Phone',
    value: phoneValue,
    onPress: () => {
      if (!phoneValue) return;

      Linking.openURL(
        `tel:${phoneValue.replace(/[^\d+]/g, '')}`
      ).catch(() => {});
    },
  },
  {
    key: 'website',
    icon: 'globe-outline' as IoniconName,
    label: 'Website',
    value: websiteValue,
    onPress: () => {
      if (!websiteValue) return;

      const url = /^https?:\/\//i.test(websiteValue)
        ? websiteValue
        : `https://${websiteValue}`;

      Linking.openURL(url).catch(() => {});
    },
  },
  {
    key: 'address',
    icon: 'location-outline' as IoniconName,
    label: 'Address',
    value: addressValue,
    onPress: () => {
      if (!addressValue) return;

      Linking.openURL(
        `https://maps.google.com/?q=${encodeURIComponent(addressValue)}`
      ).catch(() => {});
    },
  },
].filter((row) => Boolean(row.value)) as ContactRowData[];
  const hoursRows = [
    { day: 'Monday – Friday', value: hours.weekdays },
    { day: 'Saturday', value: hours.saturday },
    { day: 'Sunday', value: hours.sunday },
  ];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${resource.title}${addressValue ? `\n${addressValue}` : ''}${
          websiteValue ? `\n${websiteValue}` : ''
        }`,
      });
    } catch {
      // share cancelled / unavailable
    }
  };

  const handleEdit = () => {
    router.push({
      pathname: '/(partner)/resources/edit/[id]',
      params: { id: resource.id },
    });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Resource',
      `Are you sure you want to delete "${resource.title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            void deleteResource(resource.id).finally(() => router.back());
          },
        },
      ],
    );
  };

  const renderHeroMedia = () => {
    const image = resource.image;
    if (typeof image === 'number') {
      return <Image source={image} style={styles.heroImage} resizeMode="cover" />;
    }
    if (typeof image === 'string' && image.length > 0) {
      return <Image source={{ uri: image }} style={styles.heroImage} resizeMode="cover" />;
    }
    return (
      <View style={styles.heroImageFallback}>
        <Ionicons name="business-outline" size={36} color="#90A1B9" />
      </View>
    );
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      {/* ── Header (fixed) ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Resource Details</Text>
        </View>
        <Pressable style={styles.shareBtn} onPress={handleShare}>
          <Ionicons name="share-social-outline" size={15} color="#163B73" />
        </Pressable>
      </View>

      {/* ── Scrollable content ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        {/* ── 1. Hero card ── */}
        <View style={styles.section}>
          <View style={styles.glassCard}>
            <View style={styles.heroImageWrap}>
              {renderHeroMedia()}
              {/* Figma scrim: linear-gradient(0deg, rgba(22,59,115,0.5) 0%, transparent 60%) */}
              <LinearGradient
                colors={['rgba(22, 59, 115, 0.5)', 'rgba(0, 0, 0, 0)']}
                locations={[0, 0.6]}
                start={{ x: 0.5, y: 1 }}
                end={{ x: 0.5, y: 0 }}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              />
            </View>

            <View style={styles.heroBody}>
              <Text style={styles.heroTitle}>{resource.title}</Text>
              <View style={styles.heroChips}>
                <View style={styles.categoryChip}>
                  <Text style={styles.categoryChipText}>{resource.category}</Text>
                </View>
                {resource.isVerified ? (
                  <View style={styles.verifiedChip}>
                    <Ionicons name="checkmark-circle" size={10} color="#00A63E" />
                    <Text style={styles.verifiedChipText}>Verified</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>
        </View>

        {/* ── 2. Contact information ── */}
        {contactRows.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Contact Information</Text>
            <View style={[styles.glassCard, styles.sectionCard]}>
              {contactRows.map((row, index) => (
                <Pressable
                  key={row.key}
                  style={[styles.contactRow, index === contactRows.length - 1 && styles.rowLast]}
                  onPress={row.onPress}
                >
                  <View style={styles.contactIconBox}>
                    <Ionicons name={row.icon} size={14} color="#163B73" />
                  </View>
                  <View style={styles.contactTextCol}>
                    <Text style={styles.contactLabel}>{row.label}</Text>
                    <Text style={styles.contactValue} numberOfLines={1}>
                      {row.value}
                    </Text>
                  </View>
                  <View style={styles.chevronSpacer}>
                    <Ionicons name="chevron-forward" size={13} color="#CAD5E2" />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* ── 3. Operating hours ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Operating Hours</Text>
          <View style={[styles.glassCard, styles.sectionCard]}>
            {hoursRows.map((row, index) => {
              const isClosed = row.value.trim().toLowerCase() === 'closed';
              return (
                <View
                  key={row.day}
                  style={[styles.hoursRow, index === hoursRows.length - 1 && styles.rowLast]}
                >
                  <Text style={styles.hoursDay}>{row.day}</Text>
                  <Text style={[styles.hoursTime, isClosed && styles.hoursClosed]}>{row.value}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── 4. Family reviews ── */}
        {reviews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Family Reviews</Text>
            {reviews.map((review, index) => (
              <View
                key={`${review.name}-${index}`}
                style={[styles.glassCard, styles.sectionCard, styles.reviewCard]}
              >
                <View style={styles.reviewHeader}>
                  <LinearGradient
                    colors={['#163B73', '#275DAD']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.reviewAvatar}
                  >
                    <Text style={styles.reviewAvatarText}>{getInitials(review.name)}</Text>
                  </LinearGradient>
                  <View style={styles.reviewMeta}>
                    <Text style={styles.reviewName}>{review.name}</Text>
                    <View style={styles.reviewStars}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Ionicons
                          key={star}
                          name="star"
                          size={10}
                          color={star <= review.rating ? '#F4C542' : '#E2E8F0'}
                        />
                      ))}
                    </View>
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.comment}</Text>
              </View>
            ))}
          </View>
        )}

        {/* ── 5. Actions ── */}
        <View style={styles.actionsRow}>
          <Pressable style={styles.editBtn} onPress={handleEdit}>
            <Text style={styles.editBtnText}>Edit</Text>
          </Pressable>
          <Pressable style={styles.deleteBtn} onPress={handleDelete}>
            <Text style={styles.deleteBtnText}>Delete</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles — mapped 1:1 from the Figma CSS
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  notFoundText: {
    color: '#90A1B9',
    marginTop: 40,
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },

  // ── Header: 57px, rgba(255,255,255,0.9), border-bottom rgba(255,255,255,0.5) ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.5)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    lineHeight: 24,
    color: '#163B73',
  },
  shareBtn: {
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

  // ── Section shell ──
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabel: {
    paddingHorizontal: 4,
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
  },
  sectionCard: {
    marginTop: 8,
  },
  glassCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
    overflow: 'hidden',
  },
  rowLast: {
    borderBottomWidth: 0,
  },

  // ── Hero card: 128px image + scrim + 16px body ──
  heroImageWrap: {
    height: 128,
    backgroundColor: '#F1F5F9',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroImageFallback: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroBody: {
    padding: 16,
  },
  heroTitle: {
    fontSize: 16,
    fontFamily: 'Inter_900Black',
    lineHeight: 24,
    color: '#1D293D',
  },
  heroChips: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 9999,
  },
  categoryChipText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    lineHeight: 15,
    color: '#163B73',
  },
  verifiedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: '#DCFCE7',
    borderRadius: 9999,
  },
  verifiedChipText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    lineHeight: 15,
    color: '#008236',
  },

  // ── Contact rows: 60px, divider rgba(241,245,249,0.6) ──
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  contactIconBox: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactTextCol: {
    flexShrink: 1,
  },
  contactLabel: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    lineHeight: 15,
    color: '#90A1B9',
  },
  contactValue: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    color: '#1D293D',
  },
  chevronSpacer: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  // ── Hours rows: 43px, space-between ──
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  hoursDay: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    lineHeight: 18,
    color: '#45556C',
  },
  hoursTime: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    lineHeight: 18,
    color: '#163B73',
  },
  hoursClosed: {
    color: '#FB2C36',
  },

  // ── Reviews: 92px cards, 30px gradient avatar, 10px stars ──
  reviewCard: {
    padding: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reviewAvatar: {
    width: 30,
    height: 30,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewAvatarText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    lineHeight: 16,
    color: '#FFFFFF',
  },
  reviewMeta: {
    flexShrink: 1,
  },
  reviewName: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    lineHeight: 18,
    color: '#1D293D',
  },
  reviewStars: {
    flexDirection: 'row',
    marginTop: 2,
    gap: 2,
  },
  reviewText: {
    marginTop: 8,
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
    color: '#45556C',
  },

  // ── Actions: 47.5px, 16px radius, 8px gap ──
  actionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 100,
    paddingTop: 16,
    gap: 8,
  },
  editBtn: {
    flex: 1,
    height: 47.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#163B73',
    borderRadius: 16,
  },
  editBtnText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    lineHeight: 20,
    color: '#163B73',
  },
  deleteBtn: {
    flex: 1,
    height: 47.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(254, 242, 242, 0.8)',
    borderWidth: 2,
    borderColor: '#FFE2E2',
    borderRadius: 16,
  },
  deleteBtnText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    lineHeight: 20,
    color: '#FB2C36',
  },
});