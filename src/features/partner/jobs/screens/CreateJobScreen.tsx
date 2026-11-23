// src/features/partner/jobs/screens/CreateJobScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { WorkMode } from '../types/job.types';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import DateField from '../components/DateField';
import {
  useCreateJobMutation,
  useGetMyJobQuery,
  useUpdateJobMutation,
  useUploadCompanyLogoMutation,
} from '../../../jobs/services/jobsApi';
import type { JobWriteBody } from '../../../jobs/services/jobsApi';
import {
  EMPLOYMENT_OPTIONS,
  fromApiEmploymentType,
  isoToDateInput,
  parseSalary,
  salaryToInput,
  toApiEmploymentType,
  toApiWorkMode,
  type EmploymentDisplay,
} from '../../../jobs/utils/jobMappers';
import { useToast } from '@/shared/hooks/useToast';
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

const WORK_MODE_FROM_API: Record<string, WorkMode> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  onsite: 'On-site',
};

// Backend messages / field names -> friendly text for the form.
type FormErrors = Partial<Record<
  'employerName' | 'positionTitle' | 'applyLink' | 'listingExpiration' | 'applicationDeadline' | 'salary',
  string
>>;

const isHttpUrl = (v: string) => /^https?:\/\/\S+\.\S+/i.test(v.trim());

const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const ALLOWED_LOGO_EXT = ['png', 'jpg', 'jpeg'];

export default function CreateJobScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEditMode = Boolean(id);

  const { data: existing, isLoading: loadingExisting, error: loadError } =
    useGetMyJobQuery(id as string, { skip: !isEditMode });
  const [createJob, { isLoading: creating }] = useCreateJobMutation();
  const [updateJob, { isLoading: updating }] = useUpdateJobMutation();
  const [uploadLogo, { isLoading: uploadingLogo }] = useUploadCompanyLogoMutation();
  const saving = creating || updating || uploadingLogo;
  const [errors, setErrors] = useState<FormErrors>({});

  // Employer Information
  const [employerName, setEmployerName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  // A freshly picked (not yet uploaded) image, and the already-uploaded URL.
  const [logoLocal, setLogoLocal] = useState<{ uri: string; name: string } | null>(null);
  const [logoUrl, setLogoUrl] = useState('');

  // Job Information
  const [positionTitle, setPositionTitle] = useState('');
  const [industry, setIndustry] = useState('');
  // Two DIFFERENT things: where the job is done (Remote/Hybrid/On-site)
  // and the contract (Full-time/Part-time/Contract).
  const [workMode, setWorkMode] = useState<WorkMode>('Remote');
  const [employmentType, setEmploymentType] = useState<EmploymentDisplay>('Full-time');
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

  // Fill the form once when editing an existing job.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (!existing || hydrated) return;
    setEmployerName(existing.company ?? '');
    setCompanyWebsite(existing.companyWebsite ?? '');
    setLogoUrl(existing.companyLogoUrl ?? '');
    setPositionTitle(existing.position ?? '');
    setIndustry(existing.industry ?? '');
    setWorkMode(WORK_MODE_FROM_API[existing.workMode] ?? 'Remote');
    setEmploymentType(fromApiEmploymentType(existing.employmentType));
    setLocation(existing.location ?? '');
    setSalary(salaryToInput(existing.salaryMin, existing.salaryMax));
    setMilitaryFriendly(existing.isMilitaryFriendly);
    setQualifications(existing.qualification ?? '');
    setExperienceRequired(existing.experience ?? '');
    setDescription(existing.about ?? '');
    setApplyLink(existing.applyLink ?? '');
    setApplicationDeadline(isoToDateInput(existing.applicationDeadline));
    setListingExpiration(isoToDateInput(existing.expiresAt));
    setHydrated(true);
  }, [existing, hydrated]);

  const pickLogo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') {
      toast.error('Permission needed', 'Allow photo library access to add a logo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (result.canceled || !result.assets?.length) return;

    const asset = result.assets[0];
    if (asset.fileSize && asset.fileSize > MAX_LOGO_BYTES) {
      toast.error('Logo too large', 'Please choose an image under 5MB.');
      return;
    }
    const ext = (asset.uri.split('.').pop() ?? 'jpg').toLowerCase();
    if (!ALLOWED_LOGO_EXT.includes(ext)) {
      toast.error('Unsupported file', 'Logo must be a PNG or JPG.');
      return;
    }
    setLogoLocal({ uri: asset.uri, name: asset.fileName ?? `logo.${ext}` });
  };

  const removeLogo = () => {
    setLogoLocal(null);
    setLogoUrl('');
  };

  // Draft only needs the two fields the backend requires.
  // Publish additionally needs everything the form marks with *.
  const validate = (forPublish: boolean): boolean => {
    const next: FormErrors = {};
    if (!employerName.trim()) next.employerName = 'Employer name is required.';
    if (!positionTitle.trim()) next.positionTitle = 'Position title is required.';

    if (salary.trim()) {
      const { salaryMin } = parseSalary(salary);
      if (salaryMin === undefined) next.salary = 'Enter a number, e.g. $60,000 – $80,000.';
    }

    if (forPublish) {
      if (!applyLink.trim()) next.applyLink = 'Apply link is required to publish.';
      else if (!isHttpUrl(applyLink)) next.applyLink = 'Enter a valid link starting with https://';
      if (!listingExpiration) next.listingExpiration = 'Listing expiration date is required to publish.';
    } else if (applyLink.trim() && !isHttpUrl(applyLink)) {
      next.applyLink = 'Enter a valid link starting with https://';
    }

    if (
      applicationDeadline &&
      listingExpiration &&
      applicationDeadline > listingExpiration
    ) {
      next.applicationDeadline = 'Deadline must be on or before the listing expiration.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildBody = (publish: boolean, uploadedLogoUrl: string): JobWriteBody => {
    const { salaryMin, salaryMax } = parseSalary(salary);
    const clean = (v: string) => (v.trim() ? v.trim() : undefined);
    return {
      position: positionTitle.trim(),
      company: employerName.trim(),
      companyWebsite: clean(companyWebsite),
      companyLogoUrl: clean(uploadedLogoUrl),
      industry: clean(industry),
      location: clean(location),
      workMode: toApiWorkMode(workMode),
      employmentType: toApiEmploymentType(employmentType),
      salaryMin,
      salaryMax,
      experience: clean(experienceRequired),
      qualification: clean(qualifications),
      about: clean(description),
      isMilitaryFriendly: militaryFriendly,
      applyLink: clean(applyLink),
      applicationDeadline: applicationDeadline || undefined,
      expiresAt: listingExpiration || undefined,
      publish,
    };
  };

  const submit = async (publish: boolean) => {
    if (saving) return;
    if (!validate(publish)) {
      toast.error('Please fix the highlighted fields');
      return;
    }
    try {
      // Upload the picked logo first (if any) so we can send its URL.
      let finalLogoUrl = logoUrl;
      if (logoLocal) {
        const uploaded = await uploadLogo(logoLocal).unwrap();
        finalLogoUrl = uploaded.url;
        setLogoUrl(uploaded.url);
        setLogoLocal(null);
      }
      const body = buildBody(publish, finalLogoUrl);
      if (isEditMode && id) {
        const result = await updateJob({ id, body }).unwrap();
        toast.success(
          publish && result.status === 'pending'
            ? 'Submitted for approval'
            : 'Job updated',
        );
      } else {
        await createJob(body).unwrap();
        toast.success(
          publish ? 'Submitted for approval' : 'Draft saved',
          publish
            ? 'It will show for military families once an admin approves it.'
            : undefined,
        );
      }
      router.back();
    } catch (e) {
      const err = e as {
        message?: string;
        fieldErrors?: { field: string; message: string }[];
      };
      // Show server-side field errors next to the right input when we can.
      if (err.fieldErrors?.length) {
        const mapped: FormErrors = {};
        err.fieldErrors.forEach((fe) => {
          if (fe.field === 'position') mapped.positionTitle = fe.message;
          if (fe.field === 'company') mapped.employerName = fe.message;
          if (fe.field === 'applyLink') mapped.applyLink = fe.message;
        });
        setErrors((prev) => ({ ...prev, ...mapped }));
      }
      toast.error('Could not save job', err.message ?? 'Please try again.');
    }
  };

  const handleSaveDraft = () => submit(false);
  const handlePublish = () => submit(true);

  const [previewOpen, setPreviewOpen] = useState(false);
  const handlePreview = () => {
    if (!positionTitle.trim()) {
      toast.error('Nothing to preview', 'Enter a position title first.');
      return;
    }
    setPreviewOpen(true);
  };

  // ── Edit mode: loading / not found ──
  if (isEditMode && loadingExisting) {
    return (
      <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={styles.centerState}>
          <ActivityIndicator color="#163B73" />
        </View>
      </ScreenWrapper>
    );
  }
  if (isEditMode && loadError && !existing) {
    return (
      <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={styles.centerState}>
          <Text style={styles.centerText}>
            {(loadError as { message?: string }).message ?? 'Could not load this job.'}
          </Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.centerLink}>Go Back</Text>
          </Pressable>
        </View>
      </ScreenWrapper>
    );
  }

  return (
   <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>


      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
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
          <Text style={styles.headerTitle}>{isEditMode ? 'Edit Job' : 'Create Job'}</Text>
        </View>
      </View>

      {/* Rejected by an admin: tell the partner exactly what to fix. */}
      {existing?.status === 'draft' && existing.rejectionReason ? (
        <View style={styles.rejectionBanner}>
          <Ionicons name="alert-circle-outline" size={14} color="#B91C1C" />
          <Text style={styles.rejectionBannerText}>
            Needs changes: {existing.rejectionReason}
          </Text>
        </View>
      ) : null}
      <View style={styles.noticeBanner}>
        <Text style={styles.noticeText}>
          Save Draft keeps this private. Publish sends a new job for admin approval;
          once approved, later edits go live right away.
        </Text>
      </View>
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
            <FieldError message={errors.employerName} />
          </FieldWrap>

          <FieldWrap>
            <LogoUploadField
              previewUri={logoLocal?.uri ?? (logoUrl || null)}
              onPick={pickLogo}
              onRemove={removeLogo}
              busy={uploadingLogo}
            />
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
            <FieldError message={errors.positionTitle} />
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
              {EMPLOYMENT_OPTIONS.map((opt) => {
                const isActive = opt === employmentType;
                return isActive ? (
                  <LinearGradient
                    key={opt}
                    colors={['#163B73', '#275DAD']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.segmentActive}
                  >
                    <Pressable
                      style={styles.segmentPressable}
                      onPress={() => setEmploymentType(opt)}
                    >
                      <Text style={styles.segmentTextActive}>{opt}</Text>
                    </Pressable>
                  </LinearGradient>
                ) : (
                  <Pressable
                    key={opt}
                    style={styles.segment}
                    onPress={() => setEmploymentType(opt)}
                  >
                    <Text style={styles.segmentText}>{opt}</Text>
                  </Pressable>
                );
              })}
            </View>
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Work Mode *</FieldLabel>
            <View style={styles.segmentedRow}>
              {WORK_MODES.map((mode) => {
                const isActive = mode === workMode;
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
                      onPress={() => setWorkMode(mode)}
                    >
                      <Text style={styles.segmentTextActive}>{mode}</Text>
                    </Pressable>
                  </LinearGradient>
                ) : (
                  <Pressable
                    key={mode}
                    style={styles.segment}
                    onPress={() => setWorkMode(mode)}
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
            <FieldError message={errors.salary} />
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
              autoCorrect={false}
            />
            <FieldError message={errors.applyLink} />
          </FieldWrap>

          <FieldWrap>
            <FieldLabel>Application Deadline</FieldLabel>
            <DateField
              value={applicationDeadline}
              onChange={setApplicationDeadline}
            />
            <FieldError message={errors.applicationDeadline} />
          </FieldWrap>

          <FieldWrap last>
            <FieldLabel>Listing Expiration Date *</FieldLabel>
            <DateField
              value={listingExpiration}
              onChange={setListingExpiration}
            />
            <FieldError message={errors.listingExpiration} />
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
            <Pressable
              style={[styles.saveDraftButton, saving && styles.btnDisabled]}
              onPress={handleSaveDraft}
              disabled={saving}
            >
              <Text style={styles.saveDraftText}>Save Draft</Text>
            </Pressable>

            <Pressable
              onPress={handlePublish}
              disabled={saving}
              style={[styles.publishButtonWrap, saving && styles.btnDisabled]}
            >
              <LinearGradient
                colors={['#163B73', '#275DAD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.publishButton}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.publishText}>
                    {isEditMode ? 'Save & Publish' : 'Publish'}
                  </Text>
                )}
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
      <Modal visible={previewOpen} animationType="slide" onRequestClose={() => setPreviewOpen(false)}>
        <View style={{ flex: 1, backgroundColor: '#F8FAFC', paddingTop: insets.top + 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 12 }}>
            <Text style={{ fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>Preview</Text>
            <Pressable onPress={() => setPreviewOpen(false)} hitSlop={10}>
              <Ionicons name="close" size={22} color="#163B73" />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 32, gap: 12 }}>
            {(logoLocal?.uri ?? logoUrl) ? (
              <Image source={{ uri: logoLocal?.uri ?? logoUrl }} style={styles.logoPreview} />
            ) : null}
            <Text style={{ fontSize: 20, fontFamily: 'Inter_700Bold', color: '#1D293D' }}>{positionTitle.trim()}</Text>
            <Text style={{ fontSize: 13, fontFamily: 'Inter_500Medium', color: '#62748E' }}>
              {[employerName.trim(), location.trim()].filter(Boolean).join(' · ')}
            </Text>
            <Text style={{ fontSize: 12, fontFamily: 'Inter_600SemiBold', color: '#275DAD' }}>
              {[workMode, employmentType, salary.trim(), militaryFriendly ? 'Military friendly' : '']
                .filter(Boolean)
                .join(' · ')}
            </Text>
            {!!qualifications.trim() && (
              <Text style={{ fontSize: 13, fontFamily: 'Inter_400Regular', color: '#45556C' }}>
                Qualifications: {qualifications.trim()}
              </Text>
            )}
            {!!experienceRequired && (
              <Text style={{ fontSize: 13, fontFamily: 'Inter_400Regular', color: '#45556C' }}>
                Experience: {experienceRequired}
              </Text>
            )}
            {!!description.trim() && (
              <Text style={{ fontSize: 13, lineHeight: 20, fontFamily: 'Inter_400Regular', color: '#1D293D' }}>
                {description.trim()}
              </Text>
            )}
            {!!applicationDeadline && (
              <Text style={{ fontSize: 12, fontFamily: 'Inter_500Medium', color: '#90A1B9' }}>
                Apply by {applicationDeadline}
              </Text>
            )}
          </ScrollView>
        </View>
      </Modal>
    </ScreenWrapper>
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

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <Text style={styles.fieldError}>{message}</Text>;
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

function LogoUploadField({
  previewUri,
  onPick,
  onRemove,
  busy,
}: {
  previewUri: string | null;
  onPick: () => void;
  onRemove: () => void;
  busy: boolean;
}) {
  return (
    <Pressable style={styles.uploadBox} onPress={onPick} disabled={busy}>
      {previewUri ? (
        <Image source={{ uri: previewUri }} style={styles.logoPreview} />
      ) : (
        <View style={styles.uploadIconCircle}>
          {busy ? (
            <ActivityIndicator size="small" color="#90A1B9" />
          ) : (
            <Ionicons name="cloud-upload-outline" size={18} color="#90A1B9" />
          )}
        </View>
      )}
      <View style={styles.uploadTextCol}>
        <Text style={styles.uploadTitle}>
          {previewUri ? 'Change Company Logo' : 'Upload Company Logo'}
        </Text>
        <Text style={styles.uploadSubtitle}>PNG, JPG up to 5MB</Text>
      </View>
      {previewUri ? (
        <Pressable onPress={onRemove} hitSlop={8}>
          <Ionicons name="close-circle" size={20} color="#90A1B9" />
        </Pressable>
      ) : null}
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
    backgroundColor: '#FFFFFF',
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

  fieldError: {
    marginTop: 4,
    marginLeft: 4,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#DC2626',
  },
  btnDisabled: { opacity: 0.6 },
  centerState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  centerText: { fontSize: 13, fontFamily: 'Inter_400Regular', color: '#62748E' },
  centerLink: { fontSize: 14, fontFamily: 'Inter_700Bold', color: '#163B73' },
  rejectionBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 8,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
  },
  rejectionBannerText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#B91C1C',
  },
  noticeBanner: {
    marginHorizontal: 20,
    marginBottom: 4,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
  },
  noticeText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#1E40AF',
  },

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
  logoPreview: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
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
