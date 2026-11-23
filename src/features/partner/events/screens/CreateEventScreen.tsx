// src/features/partner/events/screens/CreateEventScreen.tsx
//
// Create / edit a community event or announcement.
//   - Date + start/end time use the phone's real pickers (EventDateTimeField).
//   - The cover image is picked from the photo library and uploaded on save.
//   - "Save Draft" needs a title and a start; "Publish" also needs a location.
//   - A published event is edited in place with a single "Save Changes" button.
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useToast } from '../../../../shared/hooks/useToast';
import { useImagePicker } from '../../../../shared/hooks/useImagePicker';
import { extractErrorMessage } from '../../../../shared/utils/apiError';
import {
  useCreatePartnerEventMutation,
  useGetPartnerEventQuery,
  usePublishPartnerEventMutation,
  useUpdatePartnerEventMutation,
  useUploadEventCoverMutation,
} from '../services/partnerEventsApi';
import { combineDateAndTime } from '../hooks/eventMappers';
import EventDateTimeField from '../components/EventDateTimeField';
import LocationField from '../components/LocationField';

// ─────────────────────────────────────────────────────────────────────────────
// Local types
// ─────────────────────────────────────────────────────────────────────────────

type CategoryOption = 'Event' | 'Announcement';

const CATEGORY_OPTIONS: CategoryOption[] = ['Event', 'Announcement'];

type FieldKey = 'title' | 'date' | 'startTime' | 'endTime' | 'location' | 'maxParticipants';
type FieldErrors = Partial<Record<FieldKey, string>>;

// Mirrors the backend's limits.
const MAX_PARTICIPANTS_LIMIT = 100000;

// ─────────────────────────────────────────────────────────────────────────────
// Shared sub-components
// ─────────────────────────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return <Text style={styles.sectionLabel}>{label}</Text>;
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <Text style={styles.fieldLabel}>
      {label}
      {required && <Text style={styles.requiredStar}> *</Text>}
    </Text>
  );
}

function TextField({
  label,
  required,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  maxLength,
  error,
  style,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: TextInput['props']['keyboardType'];
  maxLength?: number;
  error?: string;
  style?: object;
}) {
  return (
    <View style={[styles.fieldBlock, style]}>
      <FieldLabel label={label} required={required} />
      <View style={[styles.textInputWrap, !!error && styles.textInputWrapError]}>
        <TextInput
          style={styles.textInputText}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(29, 41, 61, 0.5)"
          keyboardType={keyboardType}
          maxLength={maxLength}
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main screen
// ─────────────────────────────────────────────────────────────────────────────
export default function CreateEventScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const pickImage = useImagePicker();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const isEditMode = !!id;
  const { data: existingData, isLoading: loadingExisting, isError: loadFailed, refetch } =
    useGetPartnerEventQuery(String(id ?? ''), { skip: !id });
  const [createEvent] = useCreatePartnerEventMutation();
  const [updateEvent] = useUpdatePartnerEventMutation();
  const [publishEvent] = usePublishPartnerEventMutation();
  const [uploadCover] = useUploadEventCoverMutation();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryOption>('Event');
  const [day, setDay] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [location, setLocation] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');
  const [description, setDescription] = useState('');
  // Cover: a freshly picked local file wins over the one already saved.
  const [coverUri, setCoverUri] = useState<string | null>(null);
  const [savedCoverUrl, setSavedCoverUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState<null | 'draft' | 'publish'>(null);

  const isAnnouncement = category === 'Announcement';
  const alreadyPublished = existingData?.status === 'published';

  const filledFromServer = useRef(false);
  useEffect(() => {
    if (!existingData || filledFromServer.current) return;
    filledFromServer.current = true;
    const start = new Date(existingData.startsAt);
    const end = existingData.endsAt ? new Date(existingData.endsAt) : null;
    setTitle(existingData.title);
    setCategory(existingData.type === 'announcement' ? 'Announcement' : 'Event');
    setDay(start);
    setStartTime(start);
    setEndTime(end);
    setLocation(existingData.location ?? '');
    setMaxParticipants(existingData.maxParticipants ? String(existingData.maxParticipants) : '');
    setDescription(existingData.description ?? '');
    setSavedCoverUrl(existingData.coverImageUrl ?? null);
  }, [existingData]);

  const clearError = (key: FieldKey) =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  const coverShown = coverUri ?? savedCoverUrl;

  const handlePickCover = async () => {
    const uri = await pickImage({ aspect: [16, 9] });
    if (uri) setCoverUri(uri);
  };

  const handleRemoveCover = () => {
    setCoverUri(null);
    setSavedCoverUrl(null);
  };

  /** Returns the problems found, an empty object when the form is fine. */
  const validate = (publish: boolean): FieldErrors => {
    const found: FieldErrors = {};
    if (!title.trim()) found.title = 'Give the event a title.';
    if (!day) found.date = 'Pick the event date.';
    if (!startTime) found.startTime = 'Pick a start time.';
    if (!isAnnouncement && day && startTime && endTime) {
      const s = combineDateAndTime(day, startTime);
      const e = combineDateAndTime(day, endTime);
      if (e.getTime() <= s.getTime()) found.endTime = 'End time must be after the start time.';
    }
    if (publish && !isAnnouncement && !location.trim()) found.location = 'Add a location before publishing.';
    const maxText = isAnnouncement ? '' : maxParticipants.trim();
    if (maxText) {
      const n = Number(maxText);
      if (!Number.isInteger(n) || n < 1 || n > MAX_PARTICIPANTS_LIMIT) {
        found.maxParticipants = `Enter a whole number between 1 and ${MAX_PARTICIPANTS_LIMIT}.`;
      }
    }
    return found;
  };

  const save = async (publish: boolean) => {
    if (saving) return;
    const found = validate(publish);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error('Check the highlighted fields', 'Some details are missing or invalid.');
      return;
    }
    if (!day || !startTime) return;

    setSaving(publish ? 'publish' : 'draft');
    try {
      // Upload a newly picked cover first so the event is saved with its URL.
      let coverImageUrl: string | null = savedCoverUrl;
      if (coverUri) {
        try {
          coverImageUrl = (await uploadCover({ uri: coverUri }).unwrap()).url;
        } catch (e) {
          toast.error('Could not upload the cover image', extractErrorMessage(e, 'Please try again.'));
          return;
        }
      }

      const start = combineDateAndTime(day, startTime);
      const end = !isAnnouncement && endTime ? combineDateAndTime(day, endTime) : null;
      const maxText = isAnnouncement ? '' : maxParticipants.trim();
      const type: 'event' | 'announcement' = category === 'Announcement' ? 'announcement' : 'event';

      let eventId = id ? String(id) : '';
      if (isEditMode && eventId) {
        await updateEvent({
          id: eventId,
          body: {
            title: title.trim(),
            type,
            startsAt: start.toISOString(),
            endsAt: end ? end.toISOString() : null,
            location: isAnnouncement ? '' : location.trim(),
            description: description.trim(),
            maxParticipants: maxText ? Number(maxText) : null,
            coverImageUrl,
          },
        }).unwrap();
      } else {
        eventId = (
          await createEvent({
            title: title.trim(),
            type,
            startsAt: start.toISOString(),
            endsAt: end ? end.toISOString() : undefined,
            location: isAnnouncement ? undefined : location.trim() || undefined,
            description: description.trim() || undefined,
            maxParticipants: maxText ? Number(maxText) : undefined,
            coverImageUrl: coverImageUrl ?? undefined,
          }).unwrap()
        ).id;
      }

      if (publish && !alreadyPublished) {
        try {
          await publishEvent(eventId).unwrap();
        } catch (e) {
          // The details are saved; only the publish step failed.
          toast.error(
            'Saved, but not published',
            extractErrorMessage(e, 'Open the event and tap Publish to try again.'),
          );
          router.back();
          return;
        }
      }

      if (alreadyPublished) {
        toast.success('Changes saved', 'Your event has been updated.');
      } else if (publish) {
        toast.success('Event published', 'Your event is now live.');
      } else {
        toast.success(
          isEditMode ? 'Draft updated' : 'Draft saved',
          'Your changes have been saved as a draft.',
        );
      }
      router.back();
    } catch (e: any) {
      // Show backend field problems next to the field when we can.
      const apiFields = Array.isArray(e?.fieldErrors) ? (e.fieldErrors as { field: string; message: string }[]) : [];
      if (apiFields.length > 0) {
        const mapped: FieldErrors = {};
        for (const f of apiFields) {
          if (f.field === 'title') mapped.title = f.message;
          else if (f.field === 'endsAt') mapped.endTime = f.message;
          else if (f.field === 'startsAt') mapped.date = f.message;
          else if (f.field === 'maxParticipants') mapped.maxParticipants = f.message;
        }
        if (Object.keys(mapped).length > 0) setErrors((prev) => ({ ...prev, ...mapped }));
      }
      toast.error('Could not save event', extractErrorMessage(e, 'Please try again.'));
    } finally {
      setSaving(null);
    }
  };

  const busy = saving !== null;

  const header = (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <View style={styles.headerLeft}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={8}
        >
          <Ionicons name="arrow-back" size={18} color="#163B73" />
        </Pressable>
        <Text style={styles.headerTitle}>{isAnnouncement ? (isEditMode ? 'Edit Announcement' : 'Create Announcement') : isEditMode ? 'Edit Event' : 'Create Event'}</Text>
      </View>
    </View>
  );

  // Editing: wait for the event, and say so when it could not be loaded.
  if (isEditMode && !existingData) {
    return (
      <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
        {header}
        <View style={styles.stateWrap}>
          {loadingExisting ? (
            <ActivityIndicator color="#163B73" />
          ) : (
            <>
              <Ionicons name="cloud-offline-outline" size={28} color="#90A1B9" />
              <Text style={styles.stateText}>
                {loadFailed ? "Couldn't load this event." : 'Event not found.'}
              </Text>
              {loadFailed ? (
                <Pressable style={styles.retryBtn} onPress={() => void refetch()}>
                  <Text style={styles.retryText}>Try again</Text>
                </Pressable>
              ) : null}
            </>
          )}
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        {header}

        {/* ── EVENT COVER ── */}
        <View style={styles.section}>
          <SectionLabel label="Event Cover" />
          <View style={styles.uploadBoxMargin}>
            {coverShown ? (
              <View style={styles.coverWrap}>
                <Image source={{ uri: coverShown }} style={styles.coverImage} resizeMode="cover" />
                <View style={styles.coverActions}>
                  <Pressable
                    style={styles.coverActionBtn}
                    onPress={() => void handlePickCover()}
                    accessibilityRole="button"
                    accessibilityLabel="Change cover image"
                  >
                    <View style={styles.coverActionRow}>
                      <Ionicons name="image-outline" size={12} color="#FFFFFF" />
                      <Text style={styles.coverActionText}>Change</Text>
                    </View>
                  </Pressable>
                  <Pressable
                    style={styles.coverActionBtn}
                    onPress={handleRemoveCover}
                    accessibilityRole="button"
                    accessibilityLabel="Remove cover image"
                  >
                    <View style={styles.coverActionRow}>
                      <Ionicons name="trash-outline" size={12} color="#FFFFFF" />
                      <Text style={styles.coverActionText}>Remove</Text>
                    </View>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable
                style={styles.uploadBox}
                onPress={() => void handlePickCover()}
                accessibilityRole="button"
                accessibilityLabel="Upload cover image"
              >
                <View style={styles.uploadIconCircle}>
                  <Ionicons name="image-outline" size={20} color="#FFFFFF" />
                </View>
                <Text style={styles.uploadTitle}>Upload Cover Image</Text>
                <Text style={styles.uploadSubtitle}>PNG, JPG up to 10MB</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* ── EVENT DETAILS ── */}
        <View style={styles.section}>
          <SectionLabel label="Event Details" />
          <View style={styles.cardMargin}>
            <View style={styles.card}>
              <TextField
                label={isAnnouncement ? 'Announcement Title' : 'Event Title'}
                required
                value={title}
                onChangeText={(v) => {
                  setTitle(v);
                  clearError('title');
                }}
                placeholder={isAnnouncement ? 'e.g., Gate closure this weekend' : 'e.g., Fort Liberty Family Day'}
                maxLength={200}
                error={errors.title}
              />

              <View style={styles.fieldBlockSpaced}>
                <FieldLabel label="Category" />
                <View style={styles.categoryRow}>
                  {CATEGORY_OPTIONS.map((opt) => {
                    const active = category === opt;
                    return active ? (
                      <LinearGradient
                        key={opt}
                        colors={['#163B73', '#275DAD']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.categoryPillActive}
                      >
                        <Pressable
                          style={styles.categoryPillPress}
                          onPress={() => setCategory(opt)}
                        >
                          <Text style={styles.categoryTextActive}>{opt}</Text>
                        </Pressable>
                      </LinearGradient>
                    ) : (
                      <Pressable
                        key={opt}
                        style={styles.categoryPill}
                        onPress={() => setCategory(opt)}
                      >
                        <Text style={styles.categoryText}>{opt}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <EventDateTimeField
                label={isAnnouncement ? 'Publish Date' : 'Date'}
                required
                mode="date"
                value={day}
                onChange={(d) => {
                  setDay(d);
                  clearError('date');
                }}
                placeholder="Select date"
                minimumDate={isEditMode ? undefined : new Date()}
                error={errors.date}
                style={styles.fieldBlockSpaced}
              />

              <View style={[styles.fieldBlockSpaced, styles.timeRow]}>
                <EventDateTimeField
                  label={isAnnouncement ? 'Time' : 'Start Time'}
                  required
                  mode="time"
                  value={startTime}
                  onChange={(t) => {
                    setStartTime(t);
                    clearError('startTime');
                    clearError('endTime');
                  }}
                  error={errors.startTime}
                  style={styles.timeCol}
                />
                {!isAnnouncement && (
                <EventDateTimeField
                    label="End Time"
                    mode="time"
                    value={endTime}
                    onChange={(t) => {
                      setEndTime(t);
                      clearError('endTime');
                    }}
                    error={errors.endTime}
                    style={styles.timeCol}
                  />
                )}
              </View>
              {!isAnnouncement && endTime ? (
                <Pressable
                  onPress={() => setEndTime(null)}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear end time"
                >
                  <Text style={styles.clearLink}>Clear end time</Text>
                </Pressable>
              ) : null}

              {!isAnnouncement && (
                <LocationField
                  label="Location"
                  required
                  value={location}
                  onChangeText={(v) => {
                    setLocation(v);
                    clearError('location');
                  }}
                  placeholder="Search an address or place"
                  error={errors.location}
                  style={styles.fieldBlockSpaced}
                />
              )}

              {!isAnnouncement && (
              <TextField
                label="Max Participants (Optional)"
                value={maxParticipants}
                onChangeText={(v) => {
                  setMaxParticipants(v.replace(/[^0-9]/g, ''));
                  clearError('maxParticipants');
                }}
                placeholder="e.g., 500"
                keyboardType="number-pad"
                maxLength={6}
                error={errors.maxParticipants}
                style={styles.fieldBlockSpaced}
              />
              )}
            </View>
          </View>
        </View>

        {/* ── DESCRIPTION ── */}
        <View style={styles.section}>
          <SectionLabel label={isAnnouncement ? 'Message' : 'Description'} />
          <View style={styles.cardMargin}>
            <View style={styles.descriptionCard}>
              <TextInput
                style={styles.descriptionInput}
                value={description}
                onChangeText={setDescription}
                placeholder={isAnnouncement ? 'Write your announcement...' : 'Describe the event, what to bring, dress code, and other details...'}
                placeholderTextColor="#90A1B9"
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />
            </View>
          </View>
        </View>

        {/* ── ACTIONS ── */}
        <View style={styles.actionsSection}>
          {alreadyPublished ? (
            <Pressable
              onPress={() => void save(true)}
              disabled={busy}
              style={[styles.publishButtonWrap, busy && styles.buttonDisabled]}
              accessibilityRole="button"
              accessibilityLabel="Save changes"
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
                  <Text style={styles.publishText}>Save Changes</Text>
                )}
              </LinearGradient>
            </Pressable>
          ) : (
            <View style={styles.actionsRow}>
              <Pressable
                style={[styles.saveDraftButton, busy && styles.buttonDisabled]}
                onPress={() => void save(false)}
                disabled={busy}
                accessibilityRole="button"
                accessibilityLabel="Save draft"
              >
                {saving === 'draft' ? (
                  <ActivityIndicator color="#45556C" />
                ) : (
                  <Text style={styles.saveDraftText}>Save Draft</Text>
                )}
              </Pressable>
              <Pressable
                onPress={() => void save(true)}
                disabled={busy}
                style={[styles.publishButtonWrap, busy && styles.buttonDisabled]}
                accessibilityRole="button"
                accessibilityLabel="Publish event"
              >
                <LinearGradient
                  colors={['#163B73', '#275DAD']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.publishButton}
                >
                  {saving === 'publish' ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={styles.publishText}>Publish</Text>
                  )}
                </LinearGradient>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles — exact Figma values
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screenBg: {
    ...StyleSheet.absoluteFill,
  },

  // Decorative ambient blobs (positions scaled off the 385px design frame)
  blobTop: {
    position: 'absolute',
    width: 220,
    height: 220,
    left: 195,
    top: 80,
    backgroundColor: 'rgba(39, 93, 173, 0.06)',
    borderRadius: 110,
  },
  blobBottomLeft: {
    position: 'absolute',
    width: 180,
    height: 180,
    left: -30,
    top: 444,
    backgroundColor: 'rgba(22, 59, 115, 0.045)',
    borderRadius: 90,
  },
  blobCenter: {
    position: 'absolute',
    width: 140,
    height: 140,
    left: 107.8,
    top: 320.72,
    backgroundColor: 'rgba(244, 197, 66, 0.03)',
    borderRadius: 70,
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
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
    paddingHorizontal: 4,
  },

  // Cover upload
  uploadBoxMargin: {
    paddingTop: 8,
  },
  uploadBox: {
    height: 140,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E4A85',
  },
  uploadTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 18,
    color: '#45556C',
  },
  uploadSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
  },
  coverWrap: {
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
  },
  coverImage: { width: '100%', height: '100%' },
  coverActions: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    flexDirection: 'row',
    gap: 8,
  },
  coverActionBtn: {
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 15,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverActionRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  coverActionText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#FFFFFF',
  },

  // Cards
  cardMargin: {
    paddingTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 3,
  },

  fieldBlock: {},
  fieldBlockSpaced: {
    marginTop: 12,
  },
  fieldLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 0.25,
    textTransform: 'uppercase',
    color: '#90A1B9',
    marginBottom: 6,
  },
  requiredStar: {
    color: '#90A1B9',
  },

  textInputWrap: {
    height: 41.5,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  textInputWrapError: {
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  errorText: {
    marginTop: 4,
    paddingHorizontal: 4,
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#EF4444',
  },
  textInputText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 16,
    color: '#1D293D',
    padding: 0,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryPill: {
    flex: 1,
    height: 34.5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryPillActive: {
    flex: 1,
    height: 34.5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  categoryPillPress: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    color: '#62748E',
  },
  categoryTextActive: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    color: '#FFFFFF',
  },

  timeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  timeCol: {
    flex: 1,
    marginTop: 0,
  },
  clearLink: {
    marginTop: 6,
    paddingHorizontal: 4,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    color: '#275DAD',
  },
  stateWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  stateText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: '#62748E', textAlign: 'center' },
  retryBtn: {
    marginTop: 4,
    paddingHorizontal: 18,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: { fontFamily: 'Inter_700Bold', fontSize: 12, color: '#163B73' },

  // Description
  descriptionCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    padding: 16,
    height: 124.5,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 24,
    elevation: 3,
  },
  descriptionInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 21,
    color: '#1D293D',
    padding: 0,
  },

  // Actions
  actionsSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  saveDraftButton: {
    flex: 1,
    height: 45.5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveDraftText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    color: '#45556C',
  },
  publishButtonWrap: {
    flex: 1,
  },
  publishButton: {
    height: 45.5,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.6 },
  buttonRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  publishText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    color: '#FFFFFF',
  },
});
