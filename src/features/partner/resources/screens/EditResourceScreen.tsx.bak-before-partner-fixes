// src/features/partner/resources/screens/EditResourceScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import { apiErrorMessage } from '@/store/apiError';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Switch,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { RESOURCE_CATEGORIES } from '../constants/resourcesData';
import { useToast } from '@/shared/hooks/useToast';
import { useListPartnerResourcesQuery, useUpdatePartnerResourceMutation } from '../services/partnerResourcesApi';
import { buildHours, categoryToBackend, mapPartnerResource, splitRange } from '../hooks/resourceMappers';

// ─────────────────────────────────────────────────────────────────────────────
// Shared sub-components (identical to CreateResourceScreen)
// ─────────────────────────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <View style={styles.sectionLabelWrapper}>
      <Text style={styles.sectionLabelText}>{text}</Text>
    </View>
  );
}

function FieldLabel({ text }: { text: string }) {
  return <Text style={styles.fieldLabelText}>{text}</Text>;
}

function FormInput({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  style,
}: {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: TextInput['props']['keyboardType'];
  multiline?: boolean;
  style?: object;
}) {
  return (
    <TextInput
      style={[styles.input, multiline && styles.inputMultiline, style]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="rgba(29, 41, 61, 0.5)"
      keyboardType={keyboardType}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'center'}
    />
  );
}

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  first,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: TextInput['props']['keyboardType'];
  first?: boolean;
}) {
  return (
    <View style={[styles.formField, !first && styles.formFieldMargin]}>
      <FieldLabel text={label} />
      <FormInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        style={{ marginTop: 9 }}
      />
    </View>
  );
}

function GlassCard({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

function HoursRow({
  day,
  open,
  close,
  onOpenChange,
  onCloseChange,
  first,
}: {
  day: string;
  open: string;
  close: string;
  onOpenChange: (v: string) => void;
  onCloseChange: (v: string) => void;
  first?: boolean;
}) {
  return (
    <View style={[styles.hoursRow, !first && styles.hoursRowMargin]}>
      <View style={styles.hoursDay}>
        <Text style={styles.hoursDayText}>{day}</Text>
      </View>
      <TextInput
        style={styles.hoursInput}
        value={open}
        onChangeText={onOpenChange}
        placeholder="8:00 AM"
        placeholderTextColor="rgba(29,41,61,0.4)"
        textAlign="center"
      />
      <Text style={styles.hoursDash}>–</Text>
      <TextInput
        style={styles.hoursInput}
        value={close}
        onChangeText={onCloseChange}
        placeholder="5:00 PM"
        placeholderTextColor="rgba(29,41,61,0.4)"
        textAlign="center"
      />
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main screen
// ─────────────────────────────────────────────────────────────────────────────
export default function EditResourceScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Load existing resource
  const { data: listData } = useListPartnerResourcesQuery();
  const apiResource = (listData?.items ?? []).find((r) => r.id === id);
  const resource = apiResource ? mapPartnerResource(apiResource) : undefined;
  const toast = useToast();
  const [updateResource, { isLoading: saving }] = useUpdatePartnerResourceMutation();

  // Pre-fill form state from resource
  const [category, setCategory] = useState(resource?.category ?? '');
  const [name, setName] = useState(resource?.title ?? '');
  const [address, setAddress] = useState(resource?.address ?? '');
  const [phone, setPhone] = useState(resource?.phone ?? '');
  const [website, setWebsite] = useState(resource?.website ?? '');
  const [weekdayOpen, setWeekdayOpen] = useState('8:00 AM');
  const [weekdayClose, setWeekdayClose] = useState('5:00 PM');
  const [satOpen, setSatOpen] = useState('9:00 AM');
  const [satClose, setSatClose] = useState('1:00 PM');
  const [description, setDescription] = useState(resource?.description ?? '');
  const [isVerified, setIsVerified] = useState(resource?.isVerified ?? false);
  const filled = useRef(false);
  useEffect(() => {
    if (!resource || filled.current) return;
    filled.current = true;
    setCategory(resource.category);
    setName(resource.title);
    setAddress(resource.address);
    setPhone(resource.phone);
    setWebsite(resource.website);
    setDescription(resource.description);
    const [wo, wc] = splitRange(resource.hours?.weekdays);
    const [so, sc] = splitRange(resource.hours?.saturday);
    setWeekdayOpen(wo || '8:00 AM');
    setWeekdayClose(wc || '5:00 PM');
    setSatOpen(so);
    setSatClose(sc);
  }, [resource]);

  const handleUpdate = async () => {
    try {
      await updateResource({
        id: String(id),
        body: {
          category: categoryToBackend(category),
          name: name.trim(),
          description: description.trim() || undefined,
          address: address.trim() || undefined,
          phone: phone.trim() || undefined,
          website: website.trim() || undefined,
          hours: buildHours(weekdayOpen, weekdayClose, satOpen, satClose),
        },
      }).unwrap();
      toast.success('Resource updated');
      router.back();
    } catch (e: any) {
      toast.error('Could not update resource', apiErrorMessage(e, 'Please try again.'));
    }
  };

  const categoryChips = RESOURCE_CATEGORIES.filter((c) => c !== 'All');

  // Resource not found guard
  if (!resource) {
    return (
      <ScreenWrapper paddingHorizontal={20} safeTop={false} safeBottom={false}>
        <Text style={{ color: '#90A1B9', marginTop: 40 }}>Resource not found.</Text>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          {/* Edit mode: different title */}
          <Text style={styles.headerTitle}>Edit Resource</Text>
        </View>
      </View>

      {/* ── Scrollable content ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── 1. Resource Photo ── */}
        <View style={styles.section}>
          <SectionLabel text="RESOURCE PHOTO" />
          <View style={styles.sectionContent}>
            {/* In edit mode show the existing logo placeholder + change option */}
            <Pressable style={styles.uploadArea}>
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.uploadIconBox}
              >
                <Ionicons name="camera-outline" size={20} color="#FFFFFF" />
              </LinearGradient>
              <Text style={styles.uploadTitle}>Change Resource Photo</Text>
              <Text style={styles.uploadSubtitle}>PNG, JPG up to 5MB</Text>
            </Pressable>
          </View>
        </View>

        {/* ── 2. Category ── */}
        <View style={styles.section}>
          <SectionLabel text="CATEGORY *" />
          <View style={styles.sectionContent}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {categoryChips.map((cat) => {
                const isActive = cat === category;
                if (isActive) {
                  return (
                    <LinearGradient
                      key={cat}
                      colors={['#163B73', '#275DAD']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.chipActive}
                    >
                      <Pressable
                        style={styles.chipPressable}
                        onPress={() => setCategory(cat)}
                      >
                        <Text style={styles.chipTextActive}>{cat}</Text>
                      </Pressable>
                    </LinearGradient>
                  );
                }
                return (
                  <Pressable
                    key={cat}
                    style={styles.chipInactive}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={styles.chipTextInactive}>{cat}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>

        {/* ── 3. Resource Information ── */}
        <View style={styles.section}>
          <SectionLabel text="RESOURCE INFORMATION" />
          <View style={styles.sectionContent}>
            <GlassCard>
              <View style={styles.cardInner}>
                <FormField
                  label="RESOURCE NAME *"
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g., Womack Army Medical Center"
                  first
                />
                <FormField
                  label="ADDRESS *"
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Street address, Fort Liberty"
                />
                <FormField
                  label="PHONE NUMBER"
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="(910) 000-0000"
                  keyboardType="phone-pad"
                />
                <FormField
                  label="WEBSITE"
                  value={website}
                  onChangeText={setWebsite}
                  placeholder="www.example.com"
                  keyboardType="url"
                />
              </View>
            </GlassCard>
          </View>
        </View>

        {/* ── 4. Operating Hours ── */}
        <View style={styles.section}>
          <SectionLabel text="OPERATING HOURS" />
          <View style={styles.sectionContent}>
            <GlassCard>
              <View style={styles.cardInner}>
                <HoursRow
                  day="Monday – Friday"
                  open={weekdayOpen}
                  close={weekdayClose}
                  onOpenChange={setWeekdayOpen}
                  onCloseChange={setWeekdayClose}
                  first
                />
                <HoursRow
                  day="Saturday"
                  open={satOpen}
                  close={satClose}
                  onOpenChange={setSatOpen}
                  onCloseChange={setSatClose}
                />
              </View>
            </GlassCard>
          </View>
        </View>

        {/* ── 5. Description ── */}
        <View style={styles.section}>
          <SectionLabel text="DESCRIPTION" />
          <View style={styles.sectionContent}>
            <GlassCard>
              <View style={[styles.cardInner, { minHeight: 103 }]}>
                <TextInput
                  style={styles.textarea}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Describe this resource and how it helps military families…"
                  placeholderTextColor="#90A1B9"
                  multiline
                  textAlignVertical="top"
                />
              </View>
            </GlassCard>
          </View>
        </View>

        {/* ── 6. Verified toggle ── */}
        <View style={[styles.section, { paddingTop: 16 }]}>
          <View style={styles.sectionContent}>
            <GlassCard>
              <View style={styles.verifiedRow}>
                <View style={styles.verifiedInfo}>
                  <Text style={styles.verifiedTitle}>Mark as Verified</Text>
                  <Text style={styles.verifiedSub}>
                    Trusted and vetted by the installation
                  </Text>
                </View>
                <Switch
                  value={isVerified}
                  onValueChange={setIsVerified}
                  trackColor={{ false: '#E2E8F0', true: '#275DAD' }}
                  thumbColor="#FFFFFF"
                  style={styles.toggle}
                />
              </View>
            </GlassCard>
          </View>
        </View>

        {/* ── 7. Update button ── */}
        <View style={styles.saveSection}>
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.saveBtn}
          >
            <Pressable
              style={styles.saveBtnPressable}
              onPress={handleUpdate}
              disabled={saving}
            >
              {/* Edit mode: "Update Resource" */}
              <Text style={styles.saveBtnText}>Update Resource</Text>
            </Pressable>
          </LinearGradient>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles — identical to CreateResourceScreen
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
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
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabelWrapper: {
    paddingHorizontal: 4,
  },
  sectionLabelText: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
    lineHeight: 16,
  },
  sectionContent: {
    marginTop: 8,
  },
  uploadArea: {
    height: 130,
    backgroundColor: '#F1F5F9',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  uploadIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadTitle: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#45556C',
    lineHeight: 18,
  },
  uploadSubtitle: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
    lineHeight: 15,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 2,
  },
  chipActive: {
    borderRadius: 9999,
    overflow: 'hidden',
  },
  chipPressable: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipTextActive: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 16,
  },
  chipInactive: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
    borderRadius: 9999,
  },
  chipTextInactive: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#62748E',
    textAlign: 'center',
    lineHeight: 16,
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
  cardInner: {
    padding: 16,
  },
  fieldLabelText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.25,
    textTransform: 'uppercase',
    color: '#90A1B9',
    lineHeight: 15,
    marginBottom: 9,
  },
  formField: {},
  formFieldMargin: {
    marginTop: 12,
  },
  input: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    lineHeight: 16,
  },
  inputMultiline: {
    height: 80,
    paddingTop: 10,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 36,
  },
  hoursRowMargin: {
    marginTop: 12,
  },
  hoursDay: {
    width: 112,
  },
  hoursDayText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#45556C',
    lineHeight: 18,
  },
  hoursInput: {
    flex: 1,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    lineHeight: 18,
    textAlign: 'center',
    height: 36,
  },
  hoursDash: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
    lineHeight: 16,
  },
  textarea: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    lineHeight: 21,
    minHeight: 63,
  },
  verifiedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  verifiedInfo: {
    flex: 1,
    marginRight: 12,
  },
  verifiedTitle: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: '#1D293D',
    lineHeight: 20,
  },
  verifiedSub: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#90A1B9',
    lineHeight: 15,
    marginTop: 2,
  },
  toggle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  saveSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  saveBtn: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  saveBtnPressable: {
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 47,
  },
  saveBtnText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    lineHeight: 20,
    textAlign: 'center',
  },
});