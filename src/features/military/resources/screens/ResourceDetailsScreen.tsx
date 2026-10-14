import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useResourceDetails } from '../hooks/useResourceDetails';
import { CATEGORY_TABS } from '../constants/resourcesData';
import { colors } from '@/shared/theme/colors';

export default function ResourceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { resource, handleCall, handleDirections, handleWebsite, refetch } =
    useResourceDetails(id);
  const { refreshControl } = usePullToRefresh(refetch);

  if (!resource) {
    return (
      <ScreenWrapper safeTop={false} safeBottom={false}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Resource not found</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.goBack}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  const tab = CATEGORY_TABS.find((t) => t.id === resource.category);

  const InfoRow = ({ icon, label, value, onPress }: any) => (
    <Pressable
      style={styles.infoRow}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={14} color="#163B73" />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue} numberOfLines={1}>{value}</Text>
      </View>
    </Pressable>
  );

  return (
    <ScreenWrapper safeTop={false} safeBottom={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.headerBtn}>
            <Ionicons name="chevron-back" size={20} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {resource.name}
          </Text>
          <Pressable style={styles.headerBtn}>
            <Ionicons name="share-outline" size={18} color="#163B73" />
          </Pressable>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>{tab?.emoji || '📍'}</Text>
          
          <View style={styles.heroFooter}>
            <View style={styles.heroLeft}>
              <Text style={styles.heroTitle} numberOfLines={1}>
                {resource.name}
              </Text>
              <View style={styles.heroMeta}>
                <View style={styles.stars}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Ionicons
                      key={i}
                      name="star"
                      size={11}
                      color={i <= 4 ? '#F4C542' : '#E5E7EB'}
                    />
                  ))}
                </View>
                <Text style={styles.ratingText}>4.3</Text>
                <View style={styles.openPill}>
                  <Text style={styles.openPillText}>Open Now</Text>
                </View>
              </View>
            </View>
            <View style={styles.distancePill}>
              <Text style={styles.distancePillText}>
                {resource.distance ? `${resource.distance} mi` : '1.2 mi'}
              </Text>
            </View>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Information</Text>
          <View style={styles.infoRows}>
            <InfoRow
              icon="location-outline"
              label="Address"
              value={resource.address}
            />
            <InfoRow
              icon="call-outline"
              label="Phone"
              value={resource.phone}
              onPress={handleCall}
            />
            {resource.website && (
              <InfoRow
                icon="globe-outline"
                label="Website"
                value={resource.website}
                onPress={handleWebsite}
              />
            )}
            <InfoRow
              icon="time-outline"
              label="Hours"
              value={resource.hours}
            />
          </View>
        </View>

        {/* About Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.description}>{resource.description}</Text>
        </View>

        {/* Map Card */}
        <Pressable style={[styles.card, styles.mapCard]} onPress={handleDirections}>
          <View style={styles.mapContainer}>
            <View style={styles.mapPin}>
              <Ionicons name="navigate" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.mapPill}>
              <Text style={styles.mapPillText}>
                {resource.distance
                  ? `${resource.distance} mi away · Tap for directions`
                  : 'Tap for directions'}
              </Text>
            </View>
          </View>
        </Pressable>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <Pressable
            style={[styles.actionBtn, styles.actionBtnPrimary]}
            onPress={handleCall}
          >
            <Ionicons name="call" size={20} color="#FFFFFF" />
            <Text style={styles.actionBtnTextPrimary}>Call</Text>
          </Pressable>
          <Pressable
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={handleDirections}
          >
            <Ionicons name="navigate" size={20} color="#163B73" />
            <Text style={styles.actionBtnTextSecondary}>Navigate</Text>
          </Pressable>
          <Pressable
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={handleWebsite}
          >
            <Ionicons name="globe" size={20} color="#163B73" />
            <Text style={styles.actionBtnTextSecondary}>Website</Text>
          </Pressable>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F7FA',
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingBottom: 12,
    paddingHorizontal: 0,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: '#163B73',
    textAlign: 'center',
    marginHorizontal: 12,
  },
  heroCard: {
    width: '100%',
    height: 176,
    backgroundColor: '#1A3A5C',
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  heroEmoji: {
    fontSize: 60,
    opacity: 0.5,
  },
  heroFooter: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  heroLeft: {
    flex: 1,
    marginRight: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
    marginBottom: 4,
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingText: {
    color: '#6A7282',
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    marginLeft: 4,
  },
  openPill: {
    backgroundColor: 'rgba(5,223,114,0.8)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  openPillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
  },
  distancePill: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  distancePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#163B73',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardTitle: {
    color: '#163B73',
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    marginBottom: 4,
  },
  infoRows: {
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(22,59,115,0.06)',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    color: '#99A1AF',
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    marginBottom: 2,
  },
  infoValue: {
    color: '#163B73',
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
  },
  description: {
    color: '#4A5565',
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 21,
    marginTop: 8,
  },
  mapCard: {
    padding: 0,
    overflow: 'hidden',
  },
  mapContainer: {
    height: 128,
    backgroundColor: '#D6E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#163B73',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  mapPill: {
    marginTop: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  mapPillText: {
    color: '#163B73',
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    height: 63,
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  actionBtnPrimary: {
    backgroundColor: '#163B73',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  actionBtnSecondary: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  actionBtnTextPrimary: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  actionBtnTextSecondary: {
    color: '#163B73',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.textPrimary,
  },
  goBack: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: colors.primary,
  },
});