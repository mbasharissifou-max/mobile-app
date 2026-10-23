// src/features/partner/resources/components/ResourceCard.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PartnerResource } from '../types/resource.types';

interface ResourceCardProps {
  resource: PartnerResource;
  onView: () => void;
  onEdit: () => void;
  onShare: () => void;
  onDelete: () => void;
}

// ── Category pill ─────────────────────────────────────────────────────────────
function CategoryPill({ label }: { label: string }) {
  return (
    <View style={styles.categoryPill}>
      <Text style={styles.categoryText}>{label}</Text>
    </View>
  );
}

// ── Contact info row ──────────────────────────────────────────────────────────
interface ContactRowProps {
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  label: string;
  labelColor: string;
  onPress?: () => void;
}

function ContactRow({ iconName, iconColor, label, labelColor, onPress }: ContactRowProps) {
  return (
    <Pressable
      style={styles.contactRow}
      onPress={onPress}
      disabled={!onPress}
    >
      <Ionicons name={iconName} size={9} color={iconColor} />
      <Text style={[styles.contactText, { color: labelColor }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

// ── Action button ─────────────────────────────────────────────────────────────
interface ActionBtnProps {
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  onPress: () => void;
}

function ActionBtn({ iconName, label, color, onPress }: ActionBtnProps) {
  return (
    <Pressable style={styles.actionBtn} onPress={onPress}>
      <Ionicons name={iconName} size={11} color={color} />
      <Text style={[styles.actionText, { color }]}>{label}</Text>
    </Pressable>
  );
}

// ── Main card ─────────────────────────────────────────────────────────────────
export default function ResourceCard({
  resource,
  onView,
  onEdit,
  onShare,
  onDelete,
}: ResourceCardProps) {
  const handleWebsite = () => {
    if (resource.url) Linking.openURL(resource.url).catch(() => {});
  };

  const handlePhone = () => {
    if (resource.phone) Linking.openURL(`tel:${resource.phone}`).catch(() => {});
  };

  return (
    <View style={styles.card}>
      {/* ── Top content row ── */}
      <View style={styles.topRow}>
        {/* Logo placeholder */}
        <View style={styles.logoWrapper}>
          <View style={styles.logoInner} />
        </View>

        {/* Right content */}
        <View style={styles.content}>
          {/* Name + verified badge */}
          <View style={styles.nameRow}>
            <View style={styles.nameWrapper}>
              <Text style={styles.nameText} numberOfLines={2}>
                {resource.title}
              </Text>
            </View>
            {!resource.isPublished && (
              <View style={styles.hiddenBadge}>
                <Text style={styles.hiddenText}>Hidden</Text>
              </View>
            )}
          </View>

          {/* Category pill */}
          <View style={styles.categoryRow}>
            <CategoryPill label={resource.category} />
          </View>

          {/* Contact info */}
          <View style={styles.contactGroup}>
            {!!resource.phone && (
              <ContactRow
                iconName="call-outline"
                iconColor="#163B73"
                label={resource.phone}
                labelColor="#62748E"
                onPress={handlePhone}
              />
            )}
            {!!resource.address && (
              <ContactRow
                iconName="location-outline"
                iconColor="#163B73"
                label={resource.address}
                labelColor="#62748E"
              />
            )}
            {!!resource.website && (
              <ContactRow
                iconName="globe-outline"
                iconColor="#275DAD"
                label={resource.website}
                labelColor="#275DAD"
                onPress={handleWebsite}
              />
            )}
            <ContactRow
              iconName="eye-outline"
              iconColor="#90A1B9"
              label={`${resource.viewCount} ${resource.viewCount === 1 ? 'view' : 'views'}`}
              labelColor="#90A1B9"
            />
          </View>
        </View>
      </View>

      {/* ── Bottom action bar ── */}
      <View style={styles.actionBar}>
        <ActionBtn
          iconName="eye-outline"
          label="View"
          color="#275DAD"
          onPress={onView}
        />
        <ActionBtn
          iconName="create-outline"
          label="Edit"
          color="#64748B"
          onPress={onEdit}
        />
        <ActionBtn
          iconName="share-social-outline"
          label="Share"
          color="#64748B"
          onPress={onShare}
        />
        {/* Spacer */}
        <View style={styles.actionSpacer} />
        <ActionBtn
          iconName="trash-outline"
          label="Delete"
          color="#EF4444"
          onPress={onDelete}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // ── Card shell ──────────────────────────────────────────────────────────────
  card: {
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

  // ── Top row ─────────────────────────────────────────────────────────────────
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
  },

  // Logo
  logoWrapper: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  logoInner: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  // Right content column
  content: {
    flex: 1,
  },

  // Name + verified row
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
    marginBottom: 4,
  },
  nameWrapper: {
    flex: 1,
  },
  nameText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    lineHeight: 16,
    color: '#1D293D',
  },

  // Verified badge
  hiddenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: '#F1F5F9',
    borderRadius: 9999,
    marginTop: 1,
  },
  hiddenText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    color: '#62748E',
    lineHeight: 14,
  },

  // Category pill
  categoryRow: {
    marginBottom: 6,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 9999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    color: '#163B73',
    lineHeight: 15,
  },

  // Contact rows group
  contactGroup: {
    gap: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 2,
  },
  contactText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
    flex: 1,
  },

  // ── Action bar ──────────────────────────────────────────────────────────────
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(241, 245, 249, 0.6)',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
  },
  actionSpacer: {
    flex: 1,
  },
});
