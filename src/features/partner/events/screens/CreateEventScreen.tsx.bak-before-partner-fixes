// src/features/partner/events/screens/CreateEventScreen.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { apiErrorMessage } from '@/store/apiError';
import {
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
import {
  useCreatePartnerEventMutation,
  useGetPartnerEventQuery,
  usePublishPartnerEventMutation,
  useUpdatePartnerEventMutation,
} from '../services/partnerEventsApi';
import { mapEvent, parseEventDate } from '../hooks/eventMappers';

// ─────────────────────────────────────────────────────────────────────────────
// Local types
// ─────────────────────────────────────────────────────────────────────────────

type CategoryOption = 'Event' | 'Announcement' | 'Workshop';

const CATEGORY_OPTIONS: CategoryOption[] = ['Event', 'Announcement', 'Workshop'];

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
  style,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: TextInput['props']['keyboardType'];
  style?: object;
}) {
  return (
    <View style={[styles.fieldBlock, style]}>
      <FieldLabel label={label} required={required} />
      <View style={styles.textInputWrap}>
        <TextInput
          style={styles.textInputText}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(29, 41, 61, 0.5)"
          keyboardType={keyboardType}
        />
      </View>
    </View>
  );
}

function PickerField({
  label,
  required,
  value,
  placeholder,
  icon,
  onPress,
  style,
}: {
  label: string;
  required?: boolean;
  value: string;
  placeholder: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  style?: object;
}) {
  return (
    <View style={[styles.fieldBlock, style]}>
      <FieldLabel label={label} required={required} />
      <Pressable style={styles.pickerWrap} onPress={onPress}>
        <Text
          style={[styles.textInputText, !value && styles.placeholderText]}
          numberOfLines={1}
        >
          {value || placeholder}
        </Text>
        <Ionicons name={icon} size={16} color="#90A1B9" />
      </Pressable>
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
  const { id } = useLocalSearchParams<{ id?: string }>();

  const isEditMode = !!id;
  const { data: existingData } = useGetPartnerEventQuery(String(id ?? ''), { skip: !id });
  const existingEvent = useMemo(
    () => (existingData ? mapEvent(existingData) : undefined),
    [existingData],
  );
  const [createEvent] = useCreatePartnerEventMutation();
  const [updateEvent] = useUpdatePartnerEventMutation();
  const [publishEvent] = usePublishPartnerEventMutation();

  const [title, setTitle] = useState(existingEvent?.title ?? '');
  const [category, setCategory] = useState<CategoryOption>('Event');
  const [date, setDate] = useState(existingEvent?.date ?? '');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState(existingEvent?.location ?? '');
  const [maxParticipants, setMaxParticipants] = useState('');
  const [description, setDescription] = useState('');
  const filledFromServer = useRef(false);
  useEffect(() => {
    if (!existingData || filledFromServer.current) return;
    filledFromServer.current = true;
    const start = new Date(existingData.startsAt);
    const end = existingData.endsAt ? new Date(existingData.endsAt) : null;
    setTitle(existingData.title);
    setCategory(existingData.type === 'announcement' ? 'Announcement' : 'Event');
    setDate(start.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    setStartTime(start.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
    setEndTime(end ? end.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '');
    setLocation(existingData.location ?? '');
    setDescription(existingData.description ?? '');
  }, [existingData]);

  const save = async (publish: boolean) => {
    const start = parseEventDate(date, startTime);
    if (!title.trim() || !start) {
      toast.error('Missing details', 'Add a title and a date like "Aug 15, 2026".');
      return;
    }
    const end = endTime.trim() ? parseEventDate(date, endTime) : null;
    const body = {
      title: title.trim(),
      type: (category === 'Announcement' ? 'announcement' : 'event') as 'event' | 'announcement',
      startsAt: start.toISOString(),
      endsAt: end ? end.toISOString() : undefined,
      location: location.trim() || undefined,
      description: description.trim() || undefined,
    };
    try {
      let eventId = id ? String(id) : '';
      if (isEditMode && eventId) {
        await updateEvent({ id: eventId, body }).unwrap();
      } else {
        eventId = (await createEvent(body).unwrap()).id;
      }
      if (publish) await publishEvent(eventId).unwrap();
      if (publish) {
        toast.success(
          isEditMode ? 'Event updated' : 'Event published',
          isEditMode ? 'Your event changes are now live.' : 'Your event is now live.',
        );
      } else {
        toast.success(
          isEditMode ? 'Draft updated' : 'Draft saved',
          isEditMode
            ? 'Your changes have been saved as a draft.'
            : 'Your event has been saved as a draft.',
        );
      }
      router.back();
    } catch (e: any) {
      toast.error('Could not save event', apiErrorMessage(e, 'Please try again.'));
    }
  };

  const handleSaveDraft = () => {
    void save(false);
  };

  const handlePublish = () => {
    void save(true);
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}  safeBottom={false}>

   

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
           {/* ── HEADER ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>
            {isEditMode ? 'Edit Event' : 'Create Event'}
          </Text>
        </View>
      </View>
        {/* ── EVENT COVER ── */}
        <View style={styles.section}>
          <SectionLabel label="Event Cover" />
          <View style={styles.uploadBoxMargin}>
            <View style={styles.uploadBox}>
              <View style={styles.uploadIconCircle}>
                <Ionicons name="image-outline" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.uploadTitle}>Upload Cover Image</Text>
              <Text style={styles.uploadSubtitle}>PNG, JPG up to 10MB</Text>
            </View>
          </View>
        </View>

        {/* ── EVENT DETAILS ── */}
        <View style={styles.section}>
          <SectionLabel label="Event Details" />
          <View style={styles.cardMargin}>
            <View style={styles.card}>
              <TextField
                label="Event Title"
                required
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., Fort Liberty Family Day"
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

              <PickerField
                label="Date"
                required
                value={date}
                placeholder="Select date"
                icon="calendar-outline"
                onPress={() => {
                  // TODO: open native date picker
                }}
                style={styles.fieldBlockSpaced}
              />

              <View style={[styles.fieldBlockSpaced, styles.timeRow]}>
                <PickerField
                  label="Start Time"
                  required
                  value={startTime}
                  placeholder="Select time"
                  icon="time-outline"
                  onPress={() => {
                    // TODO: open native time picker
                  }}
                  style={styles.timeCol}
                />
                <PickerField
                  label="End Time"
                  value={endTime}
                  placeholder="Select time"
                  icon="time-outline"
                  onPress={() => {
                    // TODO: open native time picker
                  }}
                  style={styles.timeCol}
                />
              </View>

              <TextField
                label="Location"
                required
                value={location}
                onChangeText={setLocation}
                placeholder="e.g., Yadkin Road Recreation Area"
                style={styles.fieldBlockSpaced}
              />

              <TextField
                label="Max Participants (Optional)"
                value={maxParticipants}
                onChangeText={setMaxParticipants}
                placeholder="e.g., 500"
                keyboardType="number-pad"
                style={styles.fieldBlockSpaced}
              />
            </View>
          </View>
        </View>

        {/* ── DESCRIPTION ── */}
        <View style={styles.section}>
          <SectionLabel label="Description" />
          <View style={styles.cardMargin}>
            <View style={styles.descriptionCard}>
              <TextInput
                style={styles.descriptionInput}
                value={description}
                onChangeText={setDescription}
                placeholder="Describe the event, what to bring, dress code, and other details..."
                placeholderTextColor="#90A1B9"
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>
        </View>

        {/* ── ATTACHMENTS ── */}
        <View style={styles.section}>
          <SectionLabel label="Attachments" />
          <View style={styles.cardMargin}>
            <View style={styles.attachmentsCard}>
              <Pressable style={styles.attachButton}>
                <Ionicons name="attach-outline" size={16} color="#90A1B9" />
                <Text style={styles.attachButtonText}>
                  Attach flyer, map, or documents
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* ── ACTIONS ── */}
        <View style={styles.actionsSection}>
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
                <Text style={styles.publishText}>
                  {isEditMode ? 'Update' : 'Publish'}
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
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
  textInputText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 16,
    color: '#1D293D',
    padding: 0,
  },
  placeholderText: {
    color: 'rgba(29, 41, 61, 0.5)',
  },

  pickerWrap: {
    height: 41.5,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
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

  // Attachments
  attachmentsCard: {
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
  attachButton: {
    height: 44,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  attachButtonText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: '#62748E',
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
  publishText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    color: '#FFFFFF',
  },
});