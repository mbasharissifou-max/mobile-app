// src/features/partner/jobs/screens/CreateJobScreen.tsx
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { WorkMode } from '../types/job.types';

// ─────────────────────────────────────────────────────────────
// Dropdown option lists (not specified in Figma data — sensible defaults)
// ─────────────────────────────────────────────────────────────

const INDUSTRY_OPTIONS = [
  'Defense & Government',
  'Information Technology',
  'Healthcare',
  'Financial Services',
  'Logistics & Supply Chain',
  'Retail',
  'Education',
  'Other',
];

const EXPERIENCE_OPTIONS = [
  'Entry Level',
  '1–3 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
];

const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];

export default function CreateJobScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Employer Information
  const [employerName, setEmployerName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  // Job Information
  const [positionTitle, setPositionTitle] = useState('');
  const [industry, setIndustry] = useState('');
  const [employmentType, setEmploymentType] = useState<WorkMode>('Remote');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [militaryFriendly, setMilitaryFriendly] = useState(true);
  const [qualifications, setQualifications] = useState('');
  const [experienceRequired, setExperienceRequired] = useState('');

  // Job Description
  const [description, setDescription] = useState('');

  // Application Details
  const [applyLink, setApplyLink] = useState('');
  const [applicationDeadline, setApplicationDeadline] = useState('');
  const [listingExpiration, setListingExpiration] = useState('');

  // Dropdown modal state
  const [industryPickerOpen, setIndustryPickerOpen] = useState(false);
  const [experiencePickerOpen, setExperiencePickerOpen] = useState(false);

  const handleSaveDraft = () => {
    // TODO: wire to API — save job as draft
    router.back();
  };

  const handlePublish = () => {
    // TODO: wire to API — publish job listing
    router.back();
  };

  const handlePreview = () => {
    // TODO: navigate to a preview screen once available
  };

  return (
    <View style={styles.root}>
      {/* ── Decorative background glows (Figma: radial-gradient + blur) ── */}

      {/* ═══════════════════════════════════════════
          HEADER — Figma: 385×57 · padding 12/20
          ═══════════════════════════════════════════ */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Create Job</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        {/* ═══════════════════════════════════════════
            SECTION: EMPLOYER INFORMATION
            ═══════════════════════════════════════════ */}
        <Section title="Employer Information">
          <FieldWrap>
            <FieldLabel>Employer Name *</FieldLabel>
            <TextField
              value={employerName}
              onChangeText={setEmployerName}
              placeholder="e.g., Booz Allen Hamilton"
            />
          </FieldWrap>

          <FieldWrap>
            <LogoUploadField />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Company Website</FieldLabel>
            <TextField
              value={companyWebsite}
              onChangeText={setCompanyWebsite}
              placeholder="https://company.com"
              keyboardType="url"
              autoCapitalize="none"
            />
          </FieldWrap>
        </Section>

        {/* ═══════════════════════════════════════════
            SECTION: JOB INFORMATION
            ═══════════════════════════════════════════ */}
        <Section title="Job Information">
          <FieldWrap>
            <FieldLabel>Position Title *</FieldLabel>
            <TextField
              value={positionTitle}
              onChangeText={setPositionTitle}
              placeholder="e.g., Project Manager"
            />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Industry</FieldLabel>
            <DropdownField
              value={industry}
              placeholder="Select industry"
              onPress={() => setIndustryPickerOpen(true)}
            />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Employment Type *</FieldLabel>
            <View style={styles.segmentedRow}>
              {WORK_MODES.map((mode) => {
                const isActive = mode === employmentType;
                return isActive ? (
                  <LinearGradient
                    key={mode}
                    colors={['#163B73', '#275DAD']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.segmentActive}
                  >
                    <Pressable
                      style={styles.segmentPressable}
                      onPress={() => setEmploymentType(mode)}
                    >
                      <Text style={styles.segmentTextActive}>{mode}</Text>
                    </Pressable>
                  </LinearGradient>
                ) : (
                  <Pressable
                    key={mode}
                    style={styles.segment}
                    onPress={() => setEmploymentType(mode)}
                  >
                    <Text style={styles.segmentText}>{mode}</Text>
                  </Pressable>
                );
              })}
            </View>
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Location</FieldLabel>
            <TextField
              value={location}
              onChangeText={setLocation}
              placeholder="City, State or Remote"
            />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Salary (Optional)</FieldLabel>
            <TextField
              value={salary}
              onChangeText={setSalary}
              placeholder="e.g., $60,000 – $80,000"
              keyboardType="default"
            />
          </FieldWrap>

          {/* Military Friendly toggle */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleTextCol}>
              <Text style={styles.toggleTitle}>Military Friendly</Text>
              <Text style={styles.toggleSubtitle}>
                Employer supports military spouses
              </Text>
            </View>
            <Pressable
              accessibilityRole="switch"
              accessibilityState={{ checked: militaryFriendly }}
              onPress={() => setMilitaryFriendly((v) => !v)}
              style={[
                styles.toggleTrack,
                { backgroundColor: militaryFriendly ? '#163B73' : '#E2E8F0' },
              ]}
            >
              <View
                style={[
                  styles.toggleThumb,
                  { left: militaryFriendly ? 28 : 4 },
                ]}
              />
            </Pressable>
          </View>

          <FieldWrap>
            <FieldLabel>Qualifications</FieldLabel>
            <TextField
              value={qualifications}
              onChangeText={setQualifications}
              placeholder="e.g., Bachelor's Degree, PMP Cert"
            />
          </FieldWrap>

          <FieldWrap last>
            <FieldLabel>Experience Required</FieldLabel>
            <DropdownField
              value={experienceRequired}
              placeholder="Select experience level"
              onPress={() => setExperiencePickerOpen(true)}
            />
          </FieldWrap>
        </Section>

        {/* ═══════════════════════════════════════════
            SECTION: JOB DESCRIPTION
            ═══════════════════════════════════════════ */}
        <Section title="Job Description">
          {/* Basic formatting toolbar (visual only) */}
          <View style={styles.toolbarRow}>
            <ToolbarButton label="B" weight="900" />
            <ToolbarButton label="I" italic />
            <ToolbarButton label="U" underline />
            <ToolbarButton label="≡" />
            <ToolbarButton label="•" />
          </View>

          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the role, responsibilities, and what makes this opportunity a great fit..."
            placeholderTextColor="#90A1B9"
            multiline
            textAlignVertical="top"
          />
        </Section>

        {/* ═══════════════════════════════════════════
            SECTION: APPLICATION DETAILS
            ═══════════════════════════════════════════ */}
        <Section title="Application Details">
          <FieldWrap>
            <FieldLabel>Official Apply Link *</FieldLabel>
            <TextField
              value={applyLink}
              onChangeText={setApplyLink}
              placeholder="https://apply.company.com/..."
              keyboardType="url"
              autoCapitalize="none"
            />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Application Deadline</FieldLabel>
            <DatePickerField
              value={applicationDeadline}
              onPress={() => {
                // TODO: wire to a real date picker (e.g. @react-native-community/datetimepicker)
              }}
            />
          </FieldWrap>

          <FieldWrap last>
            <FieldLabel>Listing Expiration Date *</FieldLabel>
            <DatePickerField
              value={listingExpiration}
              onPress={() => {
                // TODO: wire to a real date picker
              }}
            />
          </FieldWrap>
        </Section>

        {/* ═══════════════════════════════════════════
            ACTIONS — Preview / Save Draft / Publish
            ═══════════════════════════════════════════ */}
        <View style={styles.actionsMargin}>
          <Pressable style={styles.previewButton} onPress={handlePreview}>
            <Text style={styles.previewButtonText}>Preview</Text>
          </Pressable>

          <View style={styles.actionsRow}>
            <Pressable style={styles.saveDraftButton} onPress={handleSaveDraft}>
              <Text style={styles.saveDraftText}>Save Draft</Text>
            </Pressable>

            <Pressable onPress={handlePublish} style={styles.publishButtonWrap}>
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.publishButton}
              >
                <Text style={styles.publishText}>Publish</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* ── Industry picker modal ── */}
      <PickerModal
        visible={industryPickerOpen}
        title="Select Industry"
        options={INDUSTRY_OPTIONS}
        selected={industry}
        onSelect={(v) => {
          setIndustry(v);
          setIndustryPickerOpen(false);
        }}
        onClose={() => setIndustryPickerOpen(false)}
      />

      {/* ── Experience picker modal ── */}
      <PickerModal
        visible={experiencePickerOpen}
        title="Select Experience Level"
        options={EXPERIENCE_OPTIONS}
        selected={experienceRequired}
        onSelect={(v) => {
          setExperienceRequired(v);
          setExperiencePickerOpen(false);
        }}
        onClose={() => setExperiencePickerOpen(false)}
      />
    </View>
  );
}

// ═══════════════════════════════════════════════════════════════
// SECTION WRAPPER — label + card
// Figma: label padding 0/4 · card margin-top 8 · card bg rgba(255,255,255,0.8)
// ═══════════════════════════════════════════════════════════════

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionOuter}>
      <View style={styles.sectionLabelWrap}>
        <Text style={styles.sectionLabel}>{title.toUpperCase()}</Text>
      </View>
      <View style={styles.sectionCardMargin}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionCardInner}>{children}</View>
        </View>
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════════════════════════
// FIELD PRIMITIVES
// ═══════════════════════════════════════════════════════════════

function FieldWrap({
  children,
  last = false,
}: {
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <View style={last ? undefined : styles.fieldMarginBottom}>
      {children}
    </View>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.fieldLabel}>{children}</Text>;
}

function TextField(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      {...props}
      style={styles.textInput}
      placeholderTextColor="rgba(29, 41, 61, 0.5)"
    />
  );
}

function DropdownField({
  value,
  placeholder,
  onPress,
}: {
  value: string;
  placeholder: string;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.dropdown} onPress={onPress}>
      <Text
        style={[
          styles.dropdownText,
          !value && styles.dropdownPlaceholder,
        ]}
        numberOfLines={1}
      >
        {value || placeholder}
      </Text>
      <Ionicons name="chevron-down" size={13} color="#90A1B9" />
    </Pressable>
  );
}

function DatePickerField({
  value,
  onPress,
}: {
  value: string;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.dropdown} onPress={onPress}>
      <Text
        style={[
          styles.dropdownText,
          !value && styles.dropdownPlaceholder,
        ]}
      >
        {value || 'Select date'}
      </Text>
      <Ionicons name="calendar-outline" size={14} color="#90A1B9" />
    </Pressable>
  );
}

function LogoUploadField() {
  return (
    <Pressable
      style={styles.uploadBox}
      onPress={() => {
        // TODO: wire to expo-image-picker once added to the project
      }}
    >
      <View style={styles.uploadIconCircle}>
        <Ionicons name="cloud-upload-outline" size={18} color="#90A1B9" />
      </View>
      <View style={styles.uploadTextCol}>
        <Text style={styles.uploadTitle}>Upload Company Logo</Text>
        <Text style={styles.uploadSubtitle}>PNG, JPG up to 5MB</Text>
      </View>
    </Pressable>
  );
}

function ToolbarButton({
  label,
  weight,
  italic,
  underline,
}: {
  label: string;
  weight?: '700' | '900';
  italic?: boolean;
  underline?: boolean;
}) {
  return (
    <Pressable style={styles.toolbarButton}>
      <Text
        style={[
          styles.toolbarButtonText,
          weight ? { fontWeight: weight } : null,
          italic && { fontStyle: 'italic' },
          underline && { textDecorationLine: 'underline' },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function PickerModal({
  visible,
  title,
  options,
  selected,
  onSelect,
  onClose,
}: {
  visible: boolean;
  title: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.modalTitle}>{title}</Text>
          <ScrollView style={{ maxHeight: 320 }}>
            {options.map((option) => {
              const isSelected = option === selected;
              return (
                <Pressable
                  key={option}
                  style={styles.modalOption}
                  onPress={() => onSelect(option)}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      isSelected && styles.modalOptionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark" size={18} color="#163B73" />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // =========================================================
  // ROOT — Figma: linear-gradient(180deg, #FAFBFC 0%, #EEF5FC 100%)
  // =========================================================
  root: {
    flex: 1,
    backgroundColor: '#EEF5FC',
    paddingBottom: 60,
  },

  glow1: {
    position: 'absolute',
    width: 220,
    height: 220,
    left: '50%',
    marginLeft: -110 + 27.5,
    top: 80,
    backgroundColor: 'rgba(39, 93, 173, 0.08)',
    borderRadius: 110,
  },
  glow2: {
    position: 'absolute',
    width: 180,
    height: 180,
    left: -30,
    top: 444,
    backgroundColor: 'rgba(22, 59, 115, 0.06)',
    borderRadius: 90,
  },
  glow3: {
    position: 'absolute',
    width: 140,
    height: 140,
    left: '28%',
    top: 320,
    backgroundColor: 'rgba(244, 197, 66, 0.04)',
    borderRadius: 70,
  },

  scroll: {
    flex: 1,
  },

  // =========================================================
  // HEADER — Figma: 385×57 · padding 12/20
  // =========================================================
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
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
  },

  // =========================================================
  // SECTION — Figma: padding 16/20/0
  // =========================================================
  sectionOuter: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabelWrap: {
    paddingHorizontal: 4,
  },
  sectionLabel: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    letterSpacing: 0.55,
    color: '#90A1B9',
  },
  sectionCardMargin: {
    paddingTop: 8,
  },
  sectionCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 4,
  },
  sectionCardInner: {
    padding: 16,
  },

  // =========================================================
  // FIELD PRIMITIVES
  // =========================================================
  fieldMarginBottom: {
    paddingBottom: 12,
  },
  fieldLabel: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    letterSpacing: 0.25,
    textTransform: 'uppercase',
    color: '#90A1B9',
    marginBottom: 6,
  },
  textInput: {
    width: '100%',
    height: 41.5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 20,
    fontSize: 13,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
  },
  dropdown: {
    width: '100%',
    height: 41.5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 13,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    flexShrink: 1,
  },
  dropdownPlaceholder: {
    color: 'rgba(29, 41, 61, 0.5)',
  },

  // Employment type segmented control
  segmentedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segment: {
    flex: 1,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    flex: 1,
    height: 36,
    borderRadius: 20,
    overflow: 'hidden',
  },
  segmentPressable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    textAlign: 'center',
    color: '#62748E',
  },
  segmentTextActive: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    textAlign: 'center',
    color: '#FFFFFF',
  },

  // Logo upload
  uploadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    borderRadius: 20,
  },
  uploadIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadTextCol: {
    flexShrink: 1,
  },
  uploadTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    color: '#314158',
  },
  uploadSubtitle: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#90A1B9',
  },

  // Military Friendly toggle row
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
  },
  toggleTextCol: {
    flexShrink: 1,
  },
  toggleTitle: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_600SemiBold',
    fontWeight: '600',
    color: '#1D293D',
  },
  toggleSubtitle: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#90A1B9',
  },
  toggleTrack: {
    width: 48,
    height: 24,
    borderRadius: 9999,
    justifyContent: 'center',
  },
  toggleThumb: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    top: 4,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  // =========================================================
  // JOB DESCRIPTION toolbar + textarea
  // =========================================================
  toolbarRow: {
    flexDirection: 'row',
    gap: 4,
    paddingBottom: 8,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  toolbarButton: {
    width: 28,
    height: 28,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarButtonText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_900Black',
    color: '#62748E',
    textAlign: 'center',
  },
  textArea: {
    minHeight: 90.5,
    fontSize: 13,
    lineHeight: 21,
    fontFamily: 'Inter_400Regular',
    fontWeight: '400',
    color: '#1D293D',
    padding: 0,
  },

  // =========================================================
  // ACTIONS — Preview / Save Draft / Publish
  // =========================================================
  actionsMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  previewButton: {
    width: '100%',
    height: 47.5,
    borderWidth: 2,
    borderColor: '#163B73',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewButtonText: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    textAlign: 'center',
    color: '#163B73',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 8,
  },
  saveDraftButton: {
    flex: 1,
    height: 45.5,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
  },
  saveDraftText: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    textAlign: 'center',
    color: '#45556C',
  },
  publishButtonWrap: {
    flex: 1,
  },
  publishButton: {
    height: 45.5,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  publishText: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    textAlign: 'center',
    color: '#FFFFFF',
  },

  // =========================================================
  // PICKER MODAL (Industry / Experience)
  // =========================================================
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
  },
  modalTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
    marginBottom: 12,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalOptionText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
  },
  modalOptionTextSelected: {
    fontFamily: 'Inter_700Bold',
    fontWeight: '700',
    color: '#163B73',
  },
});