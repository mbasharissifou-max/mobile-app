// src/features/partner/installation/screens/InstallationInfoScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useEffect, useRef, useState } from 'react';
import { apiErrorMessage } from '@/store/apiError';
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import * as Location from 'expo-location';
import {
  useGetMyInstallationQuery,
  useUpdateMyInstallationMutation,
  useUpsertMyOfficeMutation,
} from '../services/partnerInstallationApi';
import { branchFromBaseType, mapInstallation, officeKeyToBackend } from '../hooks/installationMappers';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useToast } from '../../../../shared/hooks/useToast';
import {
  BASE_TYPE_OPTIONS,
  HELPFUL_LINKS,
  INITIAL_INSTALLATION,
  KEY_OFFICES,
} from '../constants/installationData';
import type {
  HelpfulLink,
  InstallationData,
  InstallationMode,
  KeyOffice,
  OfficeValue,
} from '../types/installation.types';
import { colors } from '@/shared/theme/colors';

// ─────────────────────────────────────────────────────────────────────────────
// Shared sub-components
// ─────────────────────────────────────────────────────────────────────────────

function SectionTitle({ label }: { label: string }) {
  return (
    <View style={styles.sectionTitleWrap}>
      <Text style={styles.sectionTitle}>{label}</Text>
    </View>
  );
}

function CardLabel({ label }: { label: string }) {
  return <Text style={styles.cardLabel}>{label}</Text>;
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <View style={styles.fieldLabelRow}>
      <Text style={styles.fieldLabelText}>{label}</Text>
      {required && (
        <Text style={[styles.fieldLabelText, styles.requiredStar]}> *</Text>
      )}
    </View>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.fieldGroup}>
      <FieldLabel label={label} required={required} />
      {children}
    </View>
  );
}

function FormInput({
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: TextInput['props']['keyboardType'];
}) {
  return (
    <View style={styles.inputWrap}>
      <Ionicons name={icon} size={18} color="#A7B0C2" />
      <TextInput
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(30, 58, 95, 0.5)"
        keyboardType={keyboardType}
      />
    </View>
  );
}

function TimeInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.timeBox}>
      <Ionicons name="time-outline" size={18} color="#A7B0C2" />
      <TextInput
        style={styles.timeInput}
        value={value}
        onChangeText={onChange}
        placeholder="6:00 AM"
        placeholderTextColor="rgba(30, 58, 95, 0.5)"
      />
      <Ionicons name="chevron-down" size={14} color="#A7B0C2" />
    </View>
  );
}

function OfficeBox({
  icon,
  value,
  onChangeText,
  placeholder,
  phone,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  phone?: boolean;
}) {
  return (
    <View style={styles.officeBox}>
      <Ionicons name={icon} size={14} color="#A7B0C2" />
      <TextInput
        style={styles.officeInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(30, 58, 95, 0.5)"
        keyboardType={phone ? 'phone-pad' : 'default'}
      />
    </View>
  );
}

function BaseDropdown({
  value,
  options,
  onSelect,
}: {
  value: string;
  options: string[];
  onSelect: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable style={styles.inputWrap} onPress={() => setOpen((o) => !o)}>
        <Ionicons name="business-outline" size={18} color="#A7B0C2" />
        <Text
          style={[styles.dropdownValue, !value && styles.dropdownPlaceholder]}
          numberOfLines={1}
        >
          {value || 'Select branch of service'}
        </Text>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={18}
          color="#A7B0C2"
        />
      </Pressable>

      {open && (
        <View style={styles.dropdownList}>
          {options.map((opt) => (
            <Pressable
              key={opt}
              style={styles.dropdownOption}
              onPress={() => {
                onSelect(opt);
                setOpen(false);
              }}
            >
              <Text style={styles.dropdownOptionText}>{opt}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

function NotesField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.fieldGroup}>
      <FieldLabel label="Additional Notes" />
      <View style={styles.notesBox}>
        <View style={styles.notesRow}>
          <View style={styles.notesIconMargin}>
            <Ionicons name="document-text-outline" size={18} color="#A7B0C2" />
          </View>
          <TextInput
            style={styles.notesInput}
            value={value}
            onChangeText={onChange}
            placeholder="Add any additional information..."
            placeholderTextColor="rgba(30, 58, 95, 0.5)"
            multiline
            maxLength={250}
            textAlignVertical="top"
          />
        </View>
        <View style={styles.notesCounterRow}>
          <Text style={styles.notesCounter}>{value.length}/250</Text>
        </View>
      </View>
    </View>
  );
}

function ViewRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.viewRow, last && styles.viewRowLast]}>
      <Text style={styles.viewRowLabel}>{label}</Text>
      <Text style={styles.viewRowValue}>{value}</Text>
    </View>
  );
}

function HelpfulRow({
  link,
  last,
  onPress,
}: {
  link: HelpfulLink;
  last?: boolean;
  onPress: () => void;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      style={[
        styles.helpfulRow,
        last && styles.helpfulRowLast,
        pressed && styles.rowPressed,
      ]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
    >
      <View style={styles.helpfulIconBox}>
        <Ionicons name={link.icon} size={14} color="#163B73" />
      </View>
      <Text style={styles.helpfulLabel} numberOfLines={1}>
        {link.label}
      </Text>
      <Ionicons name="chevron-forward" size={13} color="#CAD5E2" />
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main screen
// ─────────────────────────────────────────────────────────────────────────────
export default function InstallationInfoScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  // Opened from the Home quick actions → back returns Home, not the Profile tab.
  const goBack = () => (from === 'home' ? router.navigate('/(partner)' as any) : router.back());
  // Android's back button / gesture must do the same as the arrow.
  useFocusEffect(
    React.useCallback(() => {
      if (from !== 'home') return undefined;
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        router.navigate('/(partner)' as any);
        return true;
      });
      return () => sub.remove();
    }, [from, router]),
  );
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const [mode, setMode] = useState<InstallationMode>('view');
  const [saved, setSaved] = useState<InstallationData>(INITIAL_INSTALLATION);
  const [form, setForm] = useState<InstallationData>(INITIAL_INSTALLATION);
  const { data: installationData, isLoading, isError, refetch } = useGetMyInstallationQuery();
  const [locating, setLocating] = useState(false);
  const { refreshControl } = usePullToRefresh(refetch);
  const [updateInstallation] = useUpdateMyInstallationMutation();
  const [upsertOffice] = useUpsertMyOfficeMutation();
  const loadedKey = useRef('');
  useEffect(() => {
    if (!installationData) return;
    const key = JSON.stringify(installationData);
    if (loadedKey.current === key) return;
    loadedKey.current = key;
    const mapped = mapInstallation(installationData);
    setSaved(mapped);
    setForm(mapped);
  }, [installationData]);

  /** Sends the form to the server; returns true when everything saved. */
  const persist = async (values: InstallationData): Promise<boolean> => {
    try {
      await updateInstallation({
        name: values.name,
        address: values.address,
        gpsCoordinates: values.gps,
        branch: branchFromBaseType(values.baseType),
        hoursFrom: values.hoursFrom,
        hoursTo: values.hoursTo,
        emergencyNumber: values.emergencyNumber,
        website: values.website,
        notes: values.notes,
        gateDelayMinutes: values.gateDelay.trim() === '' ? null : Math.min(120, Math.max(0, Math.round(Number(values.gateDelay) || 0))),
      }).unwrap();
      for (const [id, office] of Object.entries(values.offices)) {
        await upsertOffice({
          officeKey: officeKeyToBackend(id),
          phone: office.phone,
          building: office.building,
        }).unwrap();
      }
      return true;
    } catch (e: any) {
      toast.error('Could not save', apiErrorMessage(e, 'Please try again.'));
      return false;
    }
  };

  const setField = <K extends keyof InstallationData>(
    key: K,
    value: InstallationData[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const setOfficeField = (
    officeId: string,
    field: keyof OfficeValue,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      offices: {
        ...prev.offices,
        [officeId]: { ...prev.offices[officeId], [field]: value },
      },
    }));
  };

  const startEditing = () => {
    setForm(saved);
    setMode('edit');
  };

  /* "Done" saves too — otherwise edits would look saved but vanish on refresh. */
  const doneEditing = async () => {
    if (!(await persist(form))) return;
    setSaved(form);
    setMode('view');
    toast.success('Saved', 'Installation info has been updated.');
  };

  const useMyLocation = async () => {
    if (locating) return;
    setLocating(true);
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== 'granted') {
        toast.error('Location permission needed', 'Allow location access or type the coordinates.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setField('gps', `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
    } catch {
      toast.error('Could not get location', 'Try again or type the coordinates.');
    } finally {
      setLocating(false);
    }
  };

  /* "Save Changes" — persist current values, drop back to summary,
     show a confirmation toast, and return the user to the dashboard tab. */
  const saveChanges = async () => {
    if (!(await persist(form))) return;
    setSaved(form);
    setMode('view');
    toast.success('Saved', 'Installation info has been updated.');
    router.push('/(partner)' as any);
  };

  /* "Preview" — persist current values (same as Save Changes), show a
     confirmation toast, and route to the dashboard tab. */
  const openPreview = async () => {
    if (!(await persist(form))) return;
    setSaved(form);
    setMode('view');
    toast.success('Saved', 'Installation info has been updated.');
    router.push('/(partner)' as any);
  };

  /* Helpful Information row tap — routes to a per-resource screen.
     Update the path below once the real destination screens exist. */
   /* Helpful Information row tap — routes to the per-resource detail
     screen (app/(partner)/installation/resources/[id].tsx). */
  const openHelpfulLink = (link: HelpfulLink) => {
    router.push(`/(partner)/profile/installation/resources/${link.id}` as any);
  };

  const viewRows = [
    { id: 'name', label: 'Installation Name', value: saved.name },
    { id: 'address', label: 'Address', value: saved.address },
    { id: 'gps', label: 'Main Gate GPS Location', value: saved.gps },
    { id: 'baseType', label: 'Base Type', value: saved.baseType },
    {
      id: 'hours',
      label: 'Operating Hours',
      value: saved.hoursFrom && saved.hoursTo ? `${saved.hoursFrom}–${saved.hoursTo}` : '',
    },
    { id: 'emergency', label: 'Emergency Number', value: saved.emergencyNumber },
    { id: 'gateDelay', label: 'Typical Morning Gate Wait', value: saved.gateDelay ? `${saved.gateDelay} min` : '' },
    ...KEY_OFFICES.map((office) => ({
      id: office.id,
      label: office.name,
      value: (() => {
        const v = saved.offices[office.id];
        return v ? [v.phone, v.building].filter(Boolean).join(' · ') : '';
      })(),
    })),
    { id: 'website', label: 'Official Website', value: saved.website },
  ];

  if (isLoading || (isError && !installationData)) {
    return (
      <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false} safeBottom={false}>
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <View style={styles.headerLeft}>
            <Pressable style={styles.backBtn} onPress={goBack}>
              <Ionicons name="chevron-back" size={18} color="#163B73" />
            </Pressable>
            <Text style={styles.headerTitle}>Installation Information</Text>
          </View>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 32 }}>
          {isLoading ? (
            <ActivityIndicator color="#163B73" />
          ) : (
            <>
              <Ionicons name="business-outline" size={40} color="#90A1B9" />
              <Text style={{ fontSize: 14, textAlign: 'center', fontFamily: 'Inter_500Medium', color: '#62748E' }}>
                We couldn't load your installation. It may not be linked to your account yet.
              </Text>
              <Pressable onPress={() => refetch()}>
                <Text style={{ fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#275DAD' }}>Try again</Text>
              </Pressable>
            </>
          )}
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper keyboardAware paddingHorizontal={0} safeTop={false}  safeBottom={false}>

      <ScrollView
        style={{ flex: 1 }}
        // Only while viewing, so a refresh can never overwrite unsaved edits.
        refreshControl={mode === 'view' ? refreshControl : undefined}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
              {/* ── HEADER ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={goBack}>
            <Ionicons name="chevron-back" size={18} color="#163B73" />
          </Pressable>
          <Text style={styles.headerTitle}>Installation Information</Text>
        </View>

        {mode === 'edit' ? (
          <Pressable onPress={doneEditing} hitSlop={8}>
            <Text style={styles.headerAction}>Done</Text>
          </Pressable>
        ) : (
        <Pressable onPress={startEditing} hitSlop={8}>
  <Ionicons
    name="create-outline"
    size={20}
    color={colors.primary}
  />
</Pressable>
        )}
      </View>
        {/* ── COVER PHOTO ── */}
        <View style={styles.coverMargin}>
          <View style={styles.cover}>
            <LinearGradient
              colors={['rgba(22, 59, 115, 0.6)', 'rgba(22, 59, 115, 0)']}
              locations={[0, 0.6]}
              start={{ x: 0, y: 1 }}
              end={{ x: 0, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <Pressable style={styles.uploadPill}>
              <Ionicons name="image-outline" size={13} color="#FFFFFF" />
              <Text style={styles.uploadPillText}>Upload Cover Photo</Text>
            </Pressable>
          </View>
        </View>

        {/* ── INSTALLATION DETAILS ── */}
        <View style={styles.section}>
          <SectionTitle label="Installation Details" />

          <View style={styles.sectionContentMargin}>
            {mode === 'edit' ? (
              <View style={styles.cardsStack}>
                {/* CARD 1 — BASIC INFORMATION */}
                <View style={styles.formCard}>
                  <CardLabel label="Basic Information" />

                  <FormField label="Installation Name" required>
                    <FormInput
                      icon="business-outline"
                      value={form.name}
                      onChangeText={(v) => setField('name', v)}
                      placeholder="e.g. Fort Liberty (formerly Fort Bragg)"
                    />
                  </FormField>

                  <FormField label="Address" required>
                    <FormInput
                      icon="location-outline"
                      value={form.address}
                      onChangeText={(v) => setField('address', v)}
                      placeholder="Enter full address"
                    />
                  </FormField>

                  <FormField label="Main Gate GPS Location" required>
                    <View style={styles.inputWrap}>
                      <Ionicons name="navigate" size={18} color="#A7B0C2" />
                      <TextInput
                        style={styles.textInput}
                        value={form.gps}
                        onChangeText={(v) => setField('gps', v)}
                        placeholder="Latitude, Longitude"
                        placeholderTextColor="rgba(30, 58, 95, 0.5)"
                      />
                      <Pressable
                        style={styles.gpsButton}
                        onPress={useMyLocation}
                      >
                        {locating ? (
                          <ActivityIndicator size="small" color="#1E3A5F" />
                        ) : (
                          <Ionicons name="locate" size={16} color="#1E3A5F" />
                        )}
                      </Pressable>
                    </View>
                  </FormField>

                  <FormField label="Base Type" required>
                    <BaseDropdown
                      value={form.baseType}
                      options={BASE_TYPE_OPTIONS}
                      onSelect={(v) => setField('baseType', v)}
                    />
                  </FormField>
                </View>

                {/* CARD 2 — OPERATIONS */}
                <View style={styles.formCard}>
                  <CardLabel label="Operations" />

                  <FormField label="Operating Hours" required>
                    <View style={styles.hoursRow}>
                      <View style={styles.hoursColFrom}>
                        <Text style={styles.miniLabel}>From</Text>
                        <TimeInput
                          value={form.hoursFrom}
                          onChange={(v) => setField('hoursFrom', v)}
                        />
                      </View>
                      <View style={styles.hoursColTo}>
                        <Text style={styles.miniLabel}>To</Text>
                        <TimeInput
                          value={form.hoursTo}
                          onChange={(v) => setField('hoursTo', v)}
                        />
                      </View>
                    </View>
                  </FormField>

                  <FormField label="Emergency Number" required>
                    <FormInput
                      icon="call-outline"
                      value={form.emergencyNumber}
                      onChangeText={(v) => setField('emergencyNumber', v)}
                      placeholder="+1 (910) 396-0000"
                      keyboardType="phone-pad"
                    />
                  </FormField>

                  <FormField label="Typical Morning Gate Wait (minutes)">
                    <FormInput
                      icon="time-outline"
                      value={form.gateDelay}
                      onChangeText={(v) => setField('gateDelay', v.replace(/[^0-9]/g, '').slice(0, 3))}
                      placeholder="e.g. 15"
                      keyboardType="number-pad"
                    />
                    <Text style={styles.miniLabel}>
                      Shown to families as the usual wait at the gate during morning rush. Leave blank if unknown.
                    </Text>
                  </FormField>
                </View>

                {/* CARD 3 — KEY OFFICES */}
                <View style={styles.formCard}>
                  <CardLabel label="Key Offices" />

                  {KEY_OFFICES.map((office, index) => (
                    <React.Fragment key={office.id}>
                      {index > 0 && <View style={styles.thinDivider} />}
                      <OfficeGroupBlock
                        office={office}
                        value={form.offices[office.id]}
                        onChange={(field, v) =>
                          setOfficeField(office.id, field, v)
                        }
                      />
                    </React.Fragment>
                  ))}
                </View>

                {/* CARD 4 — ADDITIONAL DETAILS */}
                <View style={styles.formCard}>
                  <CardLabel label="Additional Details" />

                  <FormField label="Official Website">
                    <FormInput
                      icon="globe-outline"
                      value={form.website}
                      onChangeText={(v) => setField('website', v)}
                      placeholder="https://website.mil"
                      keyboardType="url"
                    />
                  </FormField>

                  <NotesField
                    value={form.notes}
                    onChange={(v) => setField('notes', v)}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.glassCard}>
                {viewRows.map((row, index) => (
                  <ViewRow
                    key={row.id}
                    label={row.label}
                    value={row.value || 'Not set'}
                    last={index === viewRows.length - 1}
                  />
                ))}
              </View>
            )}
          </View>
        </View>

        {/* ── HELPFUL INFORMATION ── */}
        <View style={styles.section}>
          <SectionTitle label="Helpful Information" />
          <View style={styles.sectionContentMargin}>
            <View style={styles.glassCard}>
              {HELPFUL_LINKS.map((link, index) => (
                <HelpfulRow
                  key={link.id}
                  link={link}
                  last={index === HELPFUL_LINKS.length - 1}
                  onPress={() => openHelpfulLink(link)}
                />
              ))}
            </View>
          </View>
        </View>

        {/* ── ACTIONS (edit mode only) ── */}
        {mode === 'edit' && (
          <View style={styles.actionsRow}>
            <PreviewButton onPress={openPreview} />
            <SaveChangesButton onPress={saveChanges} />
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

/* Preview button — plain style prop + useState press tracking
   (function-style Pressable style callback silently drops styling
   on RN 0.86.2 / Expo SDK 57, per project-wide known issue). */
function PreviewButton({ onPress }: { onPress: () => void }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      style={[styles.previewButton, pressed && styles.rowPressed]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
    >
      <Text style={styles.previewText}>Preview</Text>
    </Pressable>
  );
}

/* Save Changes button — same fix applied. */
function SaveChangesButton({ onPress }: { onPress: () => void }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      style={[styles.saveButtonWrap, pressed && styles.rowPressed]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
    >
      <LinearGradient
        colors={['#163B73', '#275DAD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.saveButton}
      >
        <Text style={styles.saveText}>Save Changes</Text>
      </LinearGradient>
    </Pressable>
  );
}

/* Key Offices editable group (icon + name + Phone/Bldg# row) */
function OfficeGroupBlock({
  office,
  value,
  onChange,
}: {
  office: KeyOffice;
  value?: OfficeValue;
  onChange: (field: keyof OfficeValue, v: string) => void;
}) {
  return (
    <View style={styles.officeGroup}>
      <View style={styles.officeHeader}>
        <Ionicons name={office.icon} size={15} color="#A7B0C2" />
        <Text style={styles.officeName}>{office.name}</Text>
      </View>
      <View style={styles.officeInputsRow}>
        <OfficeBox
          icon="call-outline"
          value={value?.phone ?? ''}
          onChangeText={(v) => onChange('phone', v)}
          placeholder="Phone"
          phone
        />
        <OfficeBox
          icon="business-outline"
          value={value?.building ?? ''}
          onChangeText={(v) => onChange('building', v)}
          placeholder="Bldg #"
        />
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles — exact Figma values
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screenBg: {
    ...StyleSheet.absoluteFill,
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
  headerAction: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 18,
    color: '#275DAD',
  },

  coverMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  cover: {
    height: 148,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  uploadPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  uploadPillText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#FFFFFF',
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitleWrap: {
    paddingLeft: 4,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#90A1B9',
  },
  sectionContentMargin: {
    paddingTop: 8,
  },
  cardsStack: {
    gap: 16,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    gap: 22,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  cardLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: '#65748B',
  },

  fieldGroup: {
    alignSelf: 'stretch',
    gap: 8,
  },
  fieldLabelRow: {
    flexDirection: 'row',
  },
  fieldLabelText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#65748B',
  },
  requiredStar: {
    color: '#E53935',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18,
    borderColor: '#E8EDF5',
    borderRadius: 16,
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: '#1E3A5F',
    paddingVertical: 0,
  },
  gpsButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1.18,
    borderColor: '#1E3A5F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dropdownValue: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: '#1E3A5F',
  },
  dropdownPlaceholder: {
    color: '#A7B0C2',
  },
  dropdownList: {
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.18,
    borderColor: '#E8EDF5',
    borderRadius: 16,
    paddingVertical: 6,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  dropdownOptionText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 18,
    color: '#1D293D',
  },

  hoursRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  hoursColFrom: {
    flexGrow: 156,
    flexBasis: 0,
    gap: 8,
  },
  hoursColTo: {
    flexGrow: 142,
    flexBasis: 0,
    gap: 8,
  },
  miniLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#65748B',
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 51,
    paddingHorizontal: 16,
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18,
    borderColor: '#E8EDF5',
    borderRadius: 16,
  },
  timeInput: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: '#65748B',
    paddingVertical: 0,
  },

  officeGroup: {
    gap: 8,
  },
  officeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  officeName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#65748B',
  },
  officeInputsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  officeBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18,
    borderColor: '#E8EDF5',
    borderRadius: 20,
  },
  officeInput: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#1E3A5F',
    paddingVertical: 0,
  },
  thinDivider: {
    height: 1,
    backgroundColor: '#E8EDF5',
  },

  notesBox: {
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18,
    borderColor: '#E8EDF5',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  notesRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  notesIconMargin: {
    paddingTop: 2,
  },
  notesInput: {
    flex: 1,
    minHeight: 96,
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#1E3A5F',
    textAlignVertical: 'top',
    paddingVertical: 0,
  },
  notesCounterRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 8,
  },
  notesCounter: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#A7B0C2',
  },

  // ── GLASS CARD (view rows + helpful links) ──
  // Figma: bg rgba(255,255,255,0.8) — semi-transparent, NOT solid white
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
  viewRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  viewRowLast: {
    borderBottomWidth: 0,
  },
  viewRowLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
  },
  viewRowValue: {
    marginTop: 2,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#1D293D',
  },

  // ── HELPFUL INFORMATION ROWS ──
  helpfulRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  helpfulRowLast: {
    borderBottomWidth: 0,
  },
  helpfulIconBox: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpfulLabel: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#314158',
  },

  // ── ACTION BUTTONS ──
  // Figma: padding 16px 20px 0, gap 12; Preview 168.5 / Save 164.5, 47.5px
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  previewButton: {
    flexGrow: 168,
    flexBasis: 0,
    height: 47.5,
    borderWidth: 2,
    borderColor: '#163B73',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    color: '#163B73',
  },
  saveButtonWrap: {
    flexGrow: 164,
    flexBasis: 0,
  },
  saveButton: {
    height: 47.5,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    lineHeight: 20,
    color: '#FFFFFF',
  },

  rowPressed: {
    opacity: 0.9,
  },
});
