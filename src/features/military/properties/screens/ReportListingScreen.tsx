// src/features/military/properties/screens/ReportListingScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToast } from '@/shared/hooks/useToast';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useReportPropertyMutation } from '../services/propertiesApi';

const REPORT_TYPES = [
  { id: 'scam', label: 'Scam Listing', emoji: '🚨' },
  { id: 'fake_photos', label: 'Fake Photos', emoji: '📷' },
  { id: 'already_rented', label: 'Already Rented', emoji: '🔒' },
  { id: 'incorrect_info', label: 'Incorrect Information', emoji: 'ℹ️' },
  { id: 'duplicate', label: 'Duplicate Listing', emoji: '📋' },
  { id: 'suspicious', label: 'Suspicious Activity', emoji: '⚠️' },
  { id: 'harassment', label: 'Harassment', emoji: '🚫' },
  { id: 'other', label: 'Other', emoji: '💬' },
];

export default function ReportListingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const {
    propertyId,
    propertyName,
    propertyAddress,
    landlordName,
    propertyImage,
  } = useLocalSearchParams<{
    propertyId: string;
    propertyName: string;
    propertyAddress: string;
    landlordName: string;
    propertyImage: string;
  }>();

  const [selectedType, setSelectedType] = useState<string>('scam');
  const [description, setDescription] = useState('');
  const MAX_CHARS = 500;
  const [reportProperty] = useReportPropertyMutation();

  const handleSubmit = async () => {
    const label = REPORT_TYPES.find((t) => t.id === selectedType)?.label ?? 'Other';
    try {
      await reportProperty({
        propertyId: propertyId ?? '',
        description: `${label}${description.trim() ? `: ${description.trim()}` : ''}`,
      }).unwrap();
      toast.success('Report Submitted', 'Thank you. We will review your report shortly.');
      router.back();
    } catch (e: any) {
      toast.error('Could not submit report', e?.message ?? 'Please try again.');
    }
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={16} color="#364153" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Listing</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Property Glass Card ── */}
        <View style={styles.glassCard}>
          <View style={styles.propertyRow}>
            {propertyImage ? (
              <Image
                source={{ uri: propertyImage }}
                style={styles.propertyImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.propertyImage, styles.propertyImageFallback]}>
                <Ionicons name="home-outline" size={24} color="#99A1AF" />
              </View>
            )}
            <View style={styles.propertyInfo}>
              <Text style={styles.propertyName} numberOfLines={1}>
                {propertyName || 'Property'}
              </Text>
              <Text style={styles.propertyAddress} numberOfLines={1}>
                {propertyAddress || ''}
              </Text>
              {!!landlordName && (
                <Text style={styles.landlordName} numberOfLines={1}>
                  Landlord: <Text style={{ fontWeight: '600' }}>{landlordName}</Text>
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* ── Report Type ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>REPORT TYPE</Text>
          <View style={styles.typeList}>
            {REPORT_TYPES.map((type) => {
              const isSelected = selectedType === type.id;
              return (
                <TouchableOpacity
                  key={type.id}
                  activeOpacity={0.7}
                  onPress={() => setSelectedType(type.id)}
                  style={[
                    styles.typeButton,
                    isSelected && styles.typeButtonSelected,
                  ]}
                >
                  <Text style={styles.typeEmoji}>{type.emoji}</Text>
                  <Text
                    style={[
                      styles.typeLabel,
                      isSelected && styles.typeLabelSelected,
                    ]}
                  >
                    {type.label}
                  </Text>
                  {isSelected && (
                    <View style={styles.checkCircle}>
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ── Description ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DESCRIPTION</Text>
          <View style={styles.textAreaWrapper}>
            <TextInput
              style={styles.textArea}
              placeholder="Describe the issue in detail..."
              placeholderTextColor="#99A1AF"
              multiline
              maxLength={MAX_CHARS}
              value={description}
              onChangeText={setDescription}
              textAlignVertical="top"
            />
          </View>
          <Text style={styles.charCount}>{description.length}/{MAX_CHARS}</Text>
        </View>

        {/* ── Attachments ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ATTACHMENTS</Text>
          <View style={styles.attachmentRow}>
            <TouchableOpacity style={styles.attachmentBtn} activeOpacity={0.7}>
              <Ionicons name="camera-outline" size={20} color="#163B73" />
              <Text style={styles.attachmentLabel}>Take Picture</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.attachmentBtn} activeOpacity={0.7}>
              <Ionicons name="images-outline" size={20} color="#163B73" />
              <Text style={styles.attachmentLabel}>Upload Photos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.attachmentBtn} activeOpacity={0.7}>
              <Ionicons name="document-outline" size={20} color="#163B73" />
              <Text style={styles.attachmentLabel}>Documents</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── HouseOps Contact Glass Card ── */}
        <View style={styles.glassCard}>
          <View style={styles.contactRow}>
            <View style={styles.contactCheck}>
              <Ionicons name="checkmark" size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.contactText}>
              Allow <Text style={styles.contactBrand}>HouseOps</Text> to contact me regarding this report for follow-up.
            </Text>
          </View>
        </View>

        {/* ── Submit Button ── */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#E7000B', '#FB2C36']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitGradient}
          >
            <Ionicons name="flag-outline" size={16} color="#FFFFFF" />
            <Text style={styles.submitText}>Submit Report</Text>
          </LinearGradient>
        </TouchableOpacity>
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
    paddingBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2332',
    lineHeight: 24,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 20,
  },

  /* Glass card */
  glassCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    padding: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
      },
      android: { elevation: 4 },
    }),
  },

  /* Property row */
  propertyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  propertyImage: {
    width: 56,
    height: 56,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  propertyImageFallback: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  propertyInfo: {
    flex: 1,
    gap: 2,
  },
  propertyName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
    lineHeight: 20,
  },
  propertyAddress: {
    fontSize: 12,
    fontWeight: '400',
    color: '#99A1AF',
    lineHeight: 16,
  },
  landlordName: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6A7282',
    lineHeight: 16,
    paddingTop: 2,
  },

  /* Section */
  section: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#99A1AF',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },

  /* Report type */
  typeList: {
    gap: 8,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
  },
  typeButtonSelected: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FF6467',
  },
  typeEmoji: {
    fontSize: 14,
    lineHeight: 20,
  },
  typeLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#364153',
    lineHeight: 20,
  },
  typeLabelSelected: {
    color: '#C10007',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: '#FB2C36',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Description */
  textAreaWrapper: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 126,
  },
  textArea: {
    fontSize: 14,
    color: '#1A2332',
    lineHeight: 20,
    minHeight: 100,
  },
  charCount: {
    fontSize: 10,
    color: '#99A1AF',
    textAlign: 'right',
    lineHeight: 15,
    marginTop: -4,
  },

  /* Attachments */
  attachmentRow: {
    flexDirection: 'row',
    gap: 8,
  },
  attachmentBtn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
  },
  attachmentLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6A7282',
    textAlign: 'center',
    lineHeight: 16,
  },

  /* HouseOps contact */
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contactCheck: {
    width: 24,
    height: 24,
    borderRadius: 16,
    backgroundColor: '#163B73',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  contactText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#364153',
    lineHeight: 19,
  },
  contactBrand: {
    fontWeight: '700',
    color: '#163B73',
  },

  /* Submit button */
  submitBtn: {
    borderRadius: 16,
    marginBottom: 50,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#FFC9C9',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 1,
        shadowRadius: 25,
      },
      android: { elevation: 8 },
    }),
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 16,
  },
  submitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 22,
  },
});