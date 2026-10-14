// src/features/landlord/profile/components/business-profile/BusinessProfileHero.tsx

import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';
import type { BusinessProfileData } from '../../types/business-profile.types';

interface Props {
  profile: BusinessProfileData;
  uploading?: 'avatar' | 'cover' | null;
  onChangeCover?: () => void;
  onChangeAvatar?: () => void;
}

export function BusinessProfileHero({ profile, uploading = null, onChangeCover, onChangeAvatar }: Props) {
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      {/* ── Cover ── */}
      <View style={styles.coverContainer}>
        <Image
          source={{ uri: profile.coverImage }}
          style={styles.coverImage}
          resizeMode="cover"
        />

        {/* Gradient overlay */}
        <LinearGradient
          colors={['rgba(22,59,115,0.3)', 'rgba(22,59,115,0.7)']}
          style={StyleSheet.absoluteFill}
        />

        {/* Back button */}
<Pressable
  onPress={() => router.replace(ROUTES.LANDLORD.PROFILE)}  // ← changed
  style={styles.backButton}
  hitSlop={8}
>
  <Ionicons name="chevron-back" size={18} color="#163B73" />
</Pressable>
        {/* Cover edit button */}
        <Pressable style={styles.coverButton} onPress={onChangeCover} disabled={uploading !== null}>
          {uploading === 'cover' ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Ionicons name="camera-outline" size={12} color="#FFFFFF" />
          )}
          <Text style={styles.coverButtonText}>Cover</Text>
        </Pressable>
      </View>

      {/* ── Profile Image ── */}
      <View style={styles.profileImageWrapper}>
        {profile.profileImage ? (
          <Image
            source={{ uri: profile.profileImage }}
            style={styles.profileImage}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.profileImage,
              { backgroundColor: '#275DAD', alignItems: 'center', justifyContent: 'center' },
            ]}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 28, fontFamily: 'Inter_700Bold' }}>
              {(profile.companyName || 'L')
                .split(/\s+/)
                .filter(Boolean)
                .map((w) => w.charAt(0))
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      {/* Camera badge — outside wrapper so overflow:hidden works on image */}
      <Pressable style={styles.profileCamera} onPress={onChangeAvatar} disabled={uploading !== null}>
        {uploading === 'avatar' ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Ionicons name="camera-outline" size={12} color="#FFFFFF" />
        )}
      </Pressable>

      {/* ── Business Header ── */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.companyName} numberOfLines={1}>
            {profile.companyName}
          </Text>

          <View style={styles.metaRow}>
            {profile.isVerified && (
              <>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={13}
                  color="#22C55E"
                />
                <Text style={styles.verifiedText}>
                  Verified Business
                </Text>
                <Text style={styles.separator}>•</Text>
              </>
            )}
            <Ionicons name="star" size={12} color="#F4C542" />
            <Text style={styles.ratingText}>
              {profile.rating.toFixed(1)} ({profile.reviewCount} reviews)
            </Text>
          </View>
        </View>

        {/* Settings button with gradient
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => pressed && { opacity: 0.7 }}
        >
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.settingsButton}
          >
            <Text style={styles.settingsText}>Setting</Text>
          </LinearGradient>
        </Pressable> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },

  /* ── Cover ── */
  coverContainer: {
    height: 200,
    position: 'relative',
    overflow: 'hidden',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },

  /* Back button — 36×36 at top:48 left:20 */
  backButton: {
    position: 'absolute',
    top: 48,
    left: 20,
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Cover edit button — 76×28 at top:48 right:19 */
  coverButton: {
    position: 'absolute',
    top: 48,
    right: 19,
    height: 28,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  coverButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
  },

  /* ── Profile Image ── */
  profileImageWrapper: {
    position: 'absolute',
    left: 20,
    top: 152,
    width: 96,
    height: 96,
    borderRadius: 16,
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12.5, // 16 − 3.5
  },

  /* Camera badge — positioned relative to hero wrapper */
  profileCamera: {
    position: 'absolute',
    left: 92,  // 20 + 72
    top: 224,  // 152 + 72
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#163B73',
    borderWidth: 1.17,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* ── Business Header ── */
  businessHeader: {
    paddingTop: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  businessInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
    color: '#1A2A3A',
  },

  /* Meta row */
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
    flexWrap: 'wrap',
  },
  verifiedText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    color: '#22C55E',
  },
  separator: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(22,59,115,0.1)',
    paddingHorizontal: 4,
  },
  ratingText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    color: '#6B7FA3',
  },

  /* Settings button — 66×28 gradient */
  settingsButton: {
    height: 28,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },
  settingsText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },
});