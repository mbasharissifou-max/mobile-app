import React, {
  useMemo,
} from 'react';

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  colors,
} from '@/shared/theme/colors';

import {
  GlassCard,
} from '../components/GlassCard';

import { useUtilityData } from '../hooks/useUtilityData';

import type {
  UtilityCategory,
} from '../types/utility.types';

import {
  useToast,
} from '@/shared/hooks/useToast';

const CATEGORY_SETUP: Record<
  UtilityCategory,
  {
    activationTime: string;
    setupLabel: string;
  }
> = {
  electricity: {
    activationTime: '24–48 hours',
    setupLabel: 'Electricity service',
  },

  gas: {
    activationTime: '1–2 days',
    setupLabel: 'Gas service',
  },

  water: {
    activationTime: 'Next business day',
    setupLabel: 'Water service',
  },

  internet: {
    activationTime: '2–3 days',
    setupLabel: 'Internet service',
  },

  trash: {
    activationTime: '1–3 business days',
    setupLabel: 'Trash collection service',
  },

  hoa: {
    activationTime: 'Contact the property association',
    setupLabel: 'HOA service',
  },
};

function getInitials(
  name: string
) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function InfoRow({
  icon,
  label,
  value,
  last = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View
      style={[
        styles.infoRow,
        last && styles.infoRowLast,
      ]}
    >
      <View style={styles.infoIcon}>
        <Ionicons
          name={icon}
          size={15}
          color="#163B73"
        />
      </View>

      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>
          {label}
        </Text>

        <Text style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );
}

function SetupStep({
  number,
  title,
  description,
  last = false,
}: {
  number: number;
  title: string;
  description: string;
  last?: boolean;
}) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepIndicator}>
        <LinearGradient
          colors={[
            '#163B73',
            '#275DAD',
          ]}
          style={styles.stepNumber}
        >
          <Text style={styles.stepNumberText}>
            {number}
          </Text>
        </LinearGradient>

        {!last ? (
          <View style={styles.stepLine} />
        ) : null}
      </View>

      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>
          {title}
        </Text>

        <Text style={styles.stepDescription}>
          {description}
        </Text>
      </View>
    </View>
  );
}

export default function ProviderDetailsScreen() {
  const router = useRouter();

  const toast = useToast();

  const params =
    useLocalSearchParams<{
      id?: string | string[];
      connected?: string | string[];
    }>();

  const providerId =
    Array.isArray(params.id)
      ? params.id[0]
      : params.id;

  const connectedParam =
    Array.isArray(params.connected)
      ? params.connected[0]
      : params.connected;

  const { providers: allProviders, connect, refetch } = useUtilityData();
  const provider = useMemo(
    () => allProviders.find((item) => item.id === providerId),
    [allProviders, providerId]
  );

  const isConnected =
    connectedParam === '1';

  if (!provider) {
    return (
      <ScreenWrapper
        scrollable
        contentPadding={0}
        safeBottom={false}
        safeTop={false}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() =>
              router.back()
            }
          >
            <Ionicons
              name="arrow-back"
              size={17}
              color="#163B73"
            />
          </Pressable>

          <Text style={styles.headerTitle}>
            Provider
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.notFound}>
          <Ionicons
            name="alert-circle-outline"
            size={40}
            color={colors.textSecondary}
          />

          <Text style={styles.notFoundTitle}>
            Provider not found
          </Text>

          <Text style={styles.notFoundText}>
            Go back and select another provider.
          </Text>
        </View>
      </ScreenWrapper>
    );
  }

  const setup =
    CATEGORY_SETUP[
      provider.category
    ];

  const initials =
    getInitials(provider.name);

  const handleConnect = () => {
    connect(provider.id)
      .then(() => {
        toast.success(
          `Connected to ${provider.name}`
        );
      })
      .catch(() => {
        toast.error('Could not connect', 'Please try again.');
      });
  };

  return (
    <ScreenWrapper
      scrollable
      onRefresh={refetch}
      contentPadding={0}
      safeBottom={false}
      safeTop={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() =>
            router.back()
          }
        >
          <Ionicons
            name="arrow-back"
            size={17}
            color="#163B73"
          />
        </Pressable>

        <Text
          style={styles.headerTitle}
          numberOfLines={1}
        >
          {provider.name}
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        {/* PROVIDER HERO */}
        <GlassCard style={styles.heroCard}>
          <View style={styles.providerRow}>
            <LinearGradient
              colors={[
                '#163B73',
                '#275DAD',
              ]}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {initials}
              </Text>
            </LinearGradient>

            <View style={styles.providerInfo}>
              <View style={styles.nameRow}>
                <Text
                  style={styles.providerName}
                  numberOfLines={1}
                >
                  {provider.name}
                </Text>

                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="shield-checkmark"
                    size={9}
                    color="#163B73"
                  />

                  <Text
                    style={styles.verifiedText}
                  >
                    Verified
                  </Text>
                </View>
              </View>

              <View style={styles.ratingRow}>
                <Ionicons
                  name="star"
                  size={13}
                  color="#F4C542"
                />

                <Text style={styles.ratingText}>
                  {provider.rating}
                </Text>

                <Text style={styles.reviewText}>
                  ({provider.reviewCount.toLocaleString()} reviews)
                </Text>
              </View>

              <View
                style={styles.militaryBadge}
              >
                <Ionicons
                  name="medal-outline"
                  size={11}
                  color="#275DAD"
                />

                <Text
                  style={styles.militaryText}
                >
                  Military Friendly
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusPill,

                isConnected
                  ? styles.connectedPill
                  : styles.availablePill,
              ]}
            >
              <Text
                style={[
                  styles.statusText,

                  isConnected
                    ? styles.connectedText
                    : styles.availableText,
                ]}
              >
                {isConnected
                  ? 'Connected'
                  : 'Available'}
              </Text>
            </View>

            <Text style={styles.statusLabel}>
              Your service status
            </Text>
          </View>
        </GlassCard>

        {/* PROVIDER INFORMATION */}
        <GlassCard style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            Provider Information
          </Text>

          <View style={styles.infoList}>
            <InfoRow
              icon="business-outline"
              label="Provider"
              value={provider.name}
            />

            <InfoRow
              icon="location-outline"
              label="Coverage Area"
              value={provider.coverageArea}
            />

            <InfoRow
              icon="cash-outline"
              label="Estimated Monthly Cost"
              value={provider.priceRange}
            />

            <InfoRow
              icon="time-outline"
              label="Activation Time"
              value={setup.activationTime}
              last
            />
          </View>
        </GlassCard>

        {/* SETUP GUIDE */}
        <GlassCard style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            Setup Guide
          </Text>

          <View style={styles.steps}>
            <SetupStep
              number={1}
              title="Choose Plan"
              description={`Select the ${setup.setupLabel} option that suits your home.`}
            />

            <SetupStep
              number={2}
              title="Verify Address"
              description="Confirm your new property and service address."
            />

            <SetupStep
              number={3}
              title="Verify Details"
              description="Provide any required identification or military documentation."
            />

            <SetupStep
              number={4}
              title="Schedule Activation"
              description={`Expect service in ${setup.activationTime}.`}
              last
            />
          </View>

          <View style={styles.estimateBox}>
            <Ionicons
              name="time-outline"
              size={14}
              color="#275DAD"
            />

            <Text style={styles.estimateText}>
              Estimated completion: {setup.activationTime}
            </Text>
          </View>
        </GlassCard>

        {/* QUICK ACTIONS */}
        <View style={styles.actionRow}>
          <View style={styles.actionCard}>
            <Ionicons
              name="globe-outline"
              size={17}
              color="#163B73"
            />

            <Text style={styles.actionText}>
              Website
            </Text>
          </View>

          <View style={styles.actionCard}>
            <Ionicons
              name="call-outline"
              size={17}
              color="#163B73"
            />

            <Text style={styles.actionText}>
              Call
            </Text>
          </View>

          <View style={styles.actionCard}>
            <Ionicons
              name="navigate-outline"
              size={17}
              color="#163B73"
            />

            <Text style={styles.actionText}>
              Directions
            </Text>
          </View>
        </View>

        {/* CONNECT CTA */}
        <Pressable
          onPress={handleConnect}
          style={({ pressed }) => [
            styles.connectCTAWrapper,

            pressed &&
              styles.ctaPressed,
          ]}
        >
          <LinearGradient
            colors={[
              '#163B73',
              '#173D77',
              '#18407B',
              '#1A427F',
              '#1B4483',
              '#1C4787',
              '#1D498B',
              '#1E4C8F',
              '#204E94',
              '#215198',
              '#22539C',
              '#2356A0',
              '#2458A4',
              '#265AA9',
              '#275DAD',
            ]}
            locations={[
              0,
              0.0714,
              0.1429,
              0.2143,
              0.2857,
              0.3571,
              0.4286,
              0.5,
              0.5714,
              0.6429,
              0.7143,
              0.7857,
              0.8571,
              0.9292,
              1,
            ]}
            start={{
              x: 0,
              y: 0.5,
            }}
            end={{
              x: 1,
              y: 0.5,
            }}
            style={styles.connectCTA}
          >
            <Text style={styles.connectCTAText}>
              Connect to {provider.name}
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 104,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 36,
    height: 36,

    borderRadius: 18,

    backgroundColor:
      '#FFFFFF',

    borderWidth: 1,
    borderColor:
      'rgba(255,255,255,0.6)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,

    paddingHorizontal: 12,

    fontFamily:
      'Inter_600SemiBold',

    fontSize: 17,
    lineHeight: 26,

    color: '#163B73',

    textAlign: 'center',
  },

  headerSpacer: {
    width: 36,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 16,
  },

  heroCard: {
    padding: 20,
    backgroundColor:
      '#ffffff',
  },

  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  avatar: {
    width: 64,
    height: 64,

    borderRadius: 20,

    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },

  providerInfo: {
    flex: 1,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },

  providerName: {
    flexShrink: 1,

    fontFamily: 'Inter_900Black',
    fontSize: 18,
    lineHeight: 27,

    color: '#163B73',
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingVertical: 2,
    paddingHorizontal: 8,

    gap: 4,

    borderRadius: 999,

    backgroundColor:
      'rgba(22,59,115,0.1)',
  },

  verifiedText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: '#163B73',
  },

  ratingRow: {
    marginTop: 4,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 4,
  },

  ratingText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: '#6A7282',
  },

  reviewText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#99A1AF',
  },

  militaryBadge: {
    alignSelf: 'flex-start',

    marginTop: 8,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 4,

    paddingVertical: 2,
    paddingHorizontal: 8,

    borderRadius: 999,

    backgroundColor:
      'rgba(39,93,173,0.08)',
  },

  militaryText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: '#275DAD',
  },

  statusRow: {
    paddingTop: 16,

    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,
  },

  statusPill: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 999,
  },

  connectedPill: {
    backgroundColor: '#DCFCE7',
  },

  availablePill: {
    backgroundColor: '#EAF2FF',
  },

  statusText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
  },

  connectedText: {
    color: '#008236',
  },

  availableText: {
    color: '#275DAD',
  },

  statusLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#99A1AF',
  },

  sectionCard: {
    padding: 16,

    backgroundColor:
      '#ffffff',
  },

  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    lineHeight: 21,

    color: '#163B73',
  },

  infoList: {
    marginTop: 8,
  },

  infoRow: {
    minHeight: 61,

    paddingVertical: 12,

    flexDirection: 'row',
    alignItems: 'flex-start',

    gap: 12,

    borderBottomWidth: 1,
    borderBottomColor:
      'rgba(22,59,115,0.06)',
  },

  infoRowLast: {
    borderBottomWidth: 0,
  },

  infoIcon: {
    width: 32,
    height: 32,

    borderRadius: 16,

    backgroundColor:
      'rgba(22,59,115,0.08)',

    alignItems: 'center',
    justifyContent: 'center',
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    lineHeight: 16,

    color: '#99A1AF',
  },

  infoValue: {
    marginTop: 2,

    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 17,

    color: '#163B73',
  },

  steps: {
    marginTop: 12,
  },

  stepRow: {
    minHeight: 52,

    flexDirection: 'row',
    alignItems: 'flex-start',

    gap: 12,
  },

  stepIndicator: {
    width: 28,
    alignItems: 'center',
  },

  stepNumber: {
    width: 28,
    height: 28,

    borderRadius: 14,

    alignItems: 'center',
    justifyContent: 'center',
  },

  stepNumberText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    color: '#FFFFFF',
  },

  stepLine: {
    width: 1,
    flex: 1,

    backgroundColor:
      'rgba(22,59,115,0.15)',
  },

  stepContent: {
    flex: 1,
    paddingBottom: 12,
  },

  stepTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 20,

    color: '#163B73',
  },

  stepDescription: {
    marginTop: 2,

    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,

    color: '#99A1AF',
  },

  estimateBox: {
    marginTop: 8,

    minHeight: 60,

    padding: 12,

    borderRadius: 20,

    backgroundColor:
      'rgba(22,59,115,0.06)',

    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,
  },

  estimateText: {
    flex: 1,

    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    lineHeight: 17,

    color: '#275DAD',
  },

  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },

  actionCard: {
    flex: 1,

    height: 63,

    borderRadius: 20,

    borderWidth: 1,
    borderColor:
      '#ffffff',

    backgroundColor:
      '#ffffff',

    alignItems: 'center',
    justifyContent: 'center',

    gap: 4,
  },

  actionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    color: '#163B73',
  },

  /*
   * CONNECT CTA
   * Updated to your Figma gradient design.
   */
  connectCTAWrapper: {
    width: '100%',
    height: 54.5,

    borderRadius: 16,

    shadowColor: '#000000',

    shadowOffset: {
      width: 0,
      height: 10,
    },

    shadowOpacity: 0.1,
    shadowRadius: 15,

    elevation: 6,
  },

  connectCTA: {
    width: '100%',
    height: 54.5,

    borderRadius: 16,

    alignItems: 'center',
    justifyContent: 'center',

    overflow: 'hidden',
  },

  /*
   * Kept from your CSS.
   */
  connectedCTA: {
    backgroundColor: '#16A34A',
  },

  ctaPressed: {
    opacity: 0.82,
  },

  connectCTAText: {
    fontFamily: 'Inter_700Bold',

    fontSize: 15,
    lineHeight: 22,

    color: '#FFFFFF',

    textAlign: 'center',
  },

  notFound: {
    minHeight: 400,

    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 30,

    gap: 8,
  },

  notFoundTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: colors.textPrimary,
  },

  notFoundText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});