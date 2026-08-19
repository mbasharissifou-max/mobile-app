// src/features/partner/installation/screens/InstallationInfoScreen.tsx
import React, { useState } from 'react';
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
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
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

// ─────────────────────────────────────────────────────────────────────────────
// Shared sub-components
// ─────────────────────────────────────────────────────────────────────────────

/* Section title — "INSTALLATION DETAILS" / "HELPFUL INFORMATION"
   Figma: Inter 700, 11px/16px, ls 0.55, uppercase, #90A1B9 */
function SectionTitle({ label }: { label: string }) {
  return (
    <View style={styles.sectionTitleWrap}>
      <Text style={styles.sectionTitle}>{label}</Text>
    </View>
  );
}

/* Card label — "BASIC INFORMATION" etc.
   Figma: Inter 500, 11px/16px, ls 0.88, uppercase, #65748B */
function CardLabel({ label }: { label: string }) {
  return <Text style={styles.cardLabel}>{label}</Text>;
}

/* Field label with required asterisk
   Figma: Inter 500, 13px/20px, #65748B + #E53935 */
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

/* Field wrapper — gap: 8 between label and input */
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

/* Standard input — Figma: 56px, #F8FAFD, border 1.18px #E8EDF5, radius 16,
   padding 0 16px, gap 12, icon 18px #A7B0C2 */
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

/* Time box — Figma: 51px, clock icon + value 13px #65748B + chevron */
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

/* Key Offices pill input — Figma: 48px, radius 20, padding 0 12px, gap 8 */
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

/* Branch-of-service dropdown (lightweight inline list) */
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

/* Additional Notes textarea + 0/250 counter */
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

/* Read-only summary row — Figma: padding 12px 16px, label 10px/15px 600 #90A1B9,
   value 13px/20px 500 #1D293D, divider rgba(241,245,249,0.6) */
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

/* Helpful Information row — Figma: 32px icon box rgba(22,59,115,0.08) radius 20,
   label 13px #314158, chevron #CAD5E2 */
function HelpfulRow({ link, last }: { link: HelpfulLink; last?: boolean }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.helpfulRow,
        last && styles.helpfulRowLast,
        pressed && styles.rowPressed,
      ]}
      onPress={() => {
        // TODO: navigate to corresponding resource/detail
      }}
    >
      <View style={styles.helpfulIconBox}>
        <Ionicons name={link.icon} size={14} color="#163B73" />
      </View>
      <Text style={styles.helpfulLabel}>{link.label}</Text>
      <Ionicons name="chevron-forward" size={13} color="#CAD5E2" />
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main screen
// ─────────────────────────────────────────────────────────────────────────────
export default function InstallationInfoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [mode, setMode] = useState<InstallationMode>('view');
  const [saved, setSaved] = useState<InstallationData>(INITIAL_INSTALLATION);
  const [form, setForm] = useState<InstallationData>(INITIAL_INSTALLATION);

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

  /* "Done" — apply + collapse back to summary */
  const doneEditing = () => {
    setSaved(form);
    setMode('view');
  };

  /* "Save Changes" — persist the current values */
  const saveChanges = () => {
    setSaved(form);
  };

  /* Summary card rows (Figma view frame) */
  const viewRows = [
    { id: 'name', label: 'Installation Name', value: saved.name },
    { id: 'address', label: 'Address', value: saved.address },
    { id: 'gps', label: 'GPS Location', value: saved.gps },
    { id: 'baseType', label: 'Base Type', value: saved.baseType },
    {
      id: 'hours',
      label: 'Operating Hours',
      value: `${saved.hoursFrom}–${saved.hoursTo}`,
    },
    { id: 'emergency', label: 'Emergency Number', value: saved.emergencyNumber },
    ...KEY_OFFICES.map((office) => ({
      id: office.id,
      label: office.name,
      value: (() => {
        const v = saved.offices[office.id];
        return v ? `${v.phone} · ${v.building}` : '';
      })(),
    })),
    { id: 'website', label: 'Official Website', value: saved.website },
  ];

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Figma: linear-gradient(180deg, #FAFBFC 0%, #EEF5FC 100%) */}
      <LinearGradient
        colors={['#FAFBFC', '#EEF5FC']}
        style={styles.screenBg}
      />

      {/* ── HEADER ── */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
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
            <Text style={styles.headerAction}>Edit</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
        {/* ── COVER PHOTO ── */}
        <View style={styles.coverMargin}>
          <View style={styles.cover}>
            {/* Figma: gradient(0deg, rgba(22,59,115,0.6) 0%, transparent 60%) */}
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
              /* ══ EDIT MODE — 4 white form cards ══ */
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

                  <FormField label="GPS Location" required>
                    <View style={styles.inputWrap}>
                      <Ionicons name="navigate" size={18} color="#A7B0C2" />
                      <TextInput
                        style={styles.textInput}
                        value={form.gps}
                        onChangeText={(v) => setField('gps', v)}
                        placeholder="Latitude, Longitude"
                        placeholderTextColor="rgba(30, 58, 95, 0.5)"
                      />
                      {/* Figma: 40px circle, border #1E3A5F */}
                      <Pressable
                        style={styles.gpsButton}
                        onPress={() => {
                          // TODO: fetch current device location
                        }}
                      >
                        <Ionicons name="locate" size={16} color="#1E3A5F" />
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
                    {/* Figma: From 156px / To 142px, gap 8 */}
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
              /* ══ VIEW MODE — glass summary card ══ */
              <View style={styles.glassCard}>
                {viewRows.map((row, index) => (
                  <ViewRow
                    key={row.id}
                    label={row.label}
                    value={row.value}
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
                />
              ))}
            </View>
          </View>
        </View>

        {/* ── ACTIONS (view mode only) ── */}
        {mode === 'view' && (
          <View style={styles.actionsRow}>
            {/* Figma: border 2px #163B73, radius 16, 47.5px */}
            <Pressable
              style={({ pressed }) => [
                styles.previewButton,
                pressed && styles.rowPressed,
              ]}
              onPress={() => {
                // TODO: preview flow
              }}
            >
              <Text style={styles.previewText}>Preview</Text>
            </Pressable>

            {/* Figma: gradient(135deg, #163B73 → #275DAD), radius 16, 47.5px */}
            <Pressable
              style={({ pressed }) => [
                styles.saveButtonWrap,
                pressed && styles.rowPressed,
              ]}
              onPress={saveChanges}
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
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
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
  // Screen background gradient
  screenBg: {
    ...StyleSheet.absoluteFillObject,
  },

  // ── HEADER ──
  // Figma: 57px, padding 12px 20px, bg rgba(255,255,255,0.9),
  // border-bottom 1px rgba(255,255,255,0.5)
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
  // Figma: 32px circle, #FFF, border #F1F5F9, soft shadow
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
  // Figma: Inter 700, 16px/24px, #163B73
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#163B73',
  },
  // Figma: Inter 700, 12px/18px, #275DAD
  headerAction: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#275DAD',
  },

  // ── COVER PHOTO ──
  coverMargin: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  // Figma: 345x148, #E2E8F0, radius 16
  cover: {
    height: 148,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  // Figma: pill 152x29, bg rgba(255,255,255,0.2), radius 20, padding 6px 12px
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
  // Figma: Inter 600, 11px/16px, #FFF
  uploadPillText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#FFFFFF',
  },

  // ── SECTION SCAFFOLDING ──
  section: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitleWrap: {
    paddingLeft: 4,
  },
  // Figma: Inter 700, 11px/16px, ls 0.55, uppercase, #90A1B9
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
  // Figma: 16px gap between cards
  cardsStack: {
    gap: 16,
  },

  // ── WHITE FORM CARD ──
  // Figma: #FFF, radius 24, padding 24, gap 22,
  // shadow 0 2 12 rgba(30,58,95,0.07)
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
  // Figma: Inter 500, 11px/16px, ls 0.88, uppercase, #65748B
  cardLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: '#65748B',
  },

  // ── FIELDS ──
  fieldGroup: {
    alignSelf: 'stretch',
    gap: 8,
  },
  fieldLabelRow: {
    flexDirection: 'row',
  },
  // Figma: Inter 500, 13px/20px, #65748B
  fieldLabelText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#65748B',
  },
  requiredStar: {
    color: '#E53935',
  },
  // Figma: 56px, #F8FAFD, border 1.18px #E8EDF5, radius 16,
  // padding 0 16px, gap 12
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
  // Figma: 40px circle, border 1.18px #1E3A5F
  gpsButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1.18,
    borderColor: '#1E3A5F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── DROPDOWN ──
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

  // ── OPERATING HOURS ──
  // Figma: From 156px / To 142px, gap 8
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
  // Figma: 51px, same input chrome, value 13px #65748B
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

  // ── KEY OFFICES ──
  officeGroup: {
    gap: 8,
  },
  officeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  // Figma: Inter 500, 13px/20px, #65748B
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
  // Figma: 48px, radius 20, padding 0 12px, gap 8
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
  // Figma: 1px divider #E8EDF5 between office groups
  thinDivider: {
    height: 1,
    backgroundColor: '#E8EDF5',
  },

  // ── NOTES TEXTAREA ──
  // Figma: 152px, padding 14px 16px, radius 16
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
  // Figma: Inter 400, 12px/18px, #A7B0C2
  notesCounter: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#A7B0C2',
  },

  // ── GLASS CARD (view rows + helpful links) ──
  // Figma: bg rgba(255,255,255,0.8), border 1px rgba(255,255,255,0.5),
  // shadow 0 4 24 rgba(22,59,115,0.09), radius 16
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
  // Figma: padding 12px 16px, divider rgba(241,245,249,0.6)
  viewRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(241, 245, 249, 0.6)',
  },
  viewRowLast: {
    borderBottomWidth: 0,
  },
  // Figma: Inter 600, 10px/15px, #90A1B9
  viewRowLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    lineHeight: 15,
    color: '#90A1B9',
  },
  // Figma: Inter 500, 13px/20px, #1D293D
  viewRowValue: {
    marginTop: 2,
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    lineHeight: 20,
    color: '#1D293D',
  },

  // ── HELPFUL INFORMATION ROWS ──
  // Figma: padding 14px 16px, gap 12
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
  // Figma: 32px, bg rgba(22,59,115,0.08), radius 20
  helpfulIconBox: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Figma: Inter 500, 13px/20px, #314158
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
    paddingVertical: 60,
    paddingTop: 16,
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
  // Figma: Inter 700, 13px/20px, #163B73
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
  // Figma: Inter 700, 13px/20px, #FFF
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