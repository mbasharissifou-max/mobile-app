// src/features/auth/screens/PartnerSetupScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HouseOpsLogo from '@/assets/illustrations/houseops_logo.svg';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { PlaceAutocompleteInput } from '../components/PlaceAutocompleteInput';
import { TimePickerInput } from '../components/TimePickerInput';
import { usePartnerSetup } from '../hooks/usePartnerSetup';
import { useGetMilitaryBranchesQuery } from '../services/authApi';
import { ROUTES } from '@/constants/routes';
import { useChangeRole } from '../hooks/useChangeRole';

// ─── Field ───────────────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  required?: boolean;
  placeholder: string;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: 'default' | 'phone-pad' | 'url' | 'decimal-pad';
  multiline?: boolean;
  maxLength?: number;
  rightElement?: React.ReactNode;
}

function Field({
  label,
  required,
  placeholder,
  iconName,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
  maxLength,
  rightElement,
}: FieldProps) {
  return (
    <View style={styles.fieldWrap}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {required && <Text style={styles.required}> *</Text>}
      </View>
      <View style={[styles.inputBox, multiline && styles.inputBoxMulti]}>
        <Ionicons name={iconName} size={18} color="#A7B0C2" style={styles.inputIcon} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(30,58,95,0.5)"
          keyboardType={keyboardType}
          multiline={multiline}
          maxLength={maxLength}
          style={[styles.input, multiline && styles.inputMulti]}
        />
        {rightElement}
      </View>
      {multiline && maxLength && (
        <Text style={styles.charCount}>{value.length}/{maxLength}</Text>
      )}
    </View>
  );
}

// ─── Branch dropdown — options come from GET /reference-data/military-branches ──

function BranchDropdown({
  value,
  onSelect,
}: {
  value: string;
  onSelect: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { data: branches = [], isLoading, isError } = useGetMilitaryBranchesQuery();

  const selectedLabel = branches.find((b) => b.value === value)?.label ?? '';

  return (
    <View style={styles.fieldWrap}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Branch of Service</Text>
        <Text style={styles.required}> *</Text>
      </View>
      <Pressable
        style={styles.inputBox}
        onPress={() => !isLoading && !isError && setOpen((o) => !o)}
      >
        <Ionicons name="shield-outline" size={18} color="#A7B0C2" style={styles.inputIcon} />
        {isLoading ? (
          <ActivityIndicator size="small" color="#1E3A5F" />
        ) : (
          <Text
            style={[styles.input, { flex: 1 }, !selectedLabel && { color: 'rgba(30,58,95,0.5)' }]}
            numberOfLines={1}
          >
            {isError ? 'Could not load branches' : (selectedLabel || 'Select branch of service')}
          </Text>
        )}
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color="#A7B0C2" />
      </Pressable>

      {open && !isLoading && !isError && (
        <View style={styles.dropdownList}>
          {branches.map((opt) => (
            <Pressable
              key={opt.value}
              style={styles.dropdownOption}
              onPress={() => {
                onSelect(opt.value);
                setOpen(false);
              }}
            >
              <Text style={styles.dropdownOptionText}>{opt.label}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

// ─── Two-col phone+building row ──────────────────────────────────────────────

interface OfficeRowProps {
  label: string;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  phone: string;
  onPhoneChange: (v: string) => void;
  building: string;
  onBuildingChange: (v: string) => void;
}

function OfficeRow({ label, iconName, phone, onPhoneChange, building, onBuildingChange }: OfficeRowProps) {
  return (
    <View style={styles.officeWrap}>
      <View style={styles.officeLabelRow}>
        <Ionicons name={iconName} size={14} color="#A7B0C2" />
        <Text style={styles.officeLabel}>{label}</Text>
      </View>
      <View style={styles.officeInputRow}>
        <View style={[styles.officeInputBox, { flex: 1 }]}>
          <Ionicons name="call-outline" size={14} color="#A7B0C2" />
          <TextInput
            value={phone}
            onChangeText={onPhoneChange}
            placeholder="Phone"
            placeholderTextColor="rgba(30,58,95,0.5)"
            keyboardType="phone-pad"
            style={styles.officeInput}
          />
        </View>
        <View style={[styles.officeInputBox, { flex: 1 }]}>
          <Ionicons name="business-outline" size={14} color="#A7B0C2" />
          <TextInput
            value={building}
            onChangeText={onBuildingChange}
            placeholder="Bldg #"
            placeholderTextColor="rgba(30,58,95,0.5)"
            style={styles.officeInput}
          />
        </View>
      </View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function PartnerSetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const {
    installationName, setInstallationName,
    address, setAddress,
    handleSelectAddress,
    gpsLocation,
    handleUseCurrentLocation,
    isLocating,
    branch, setBranch,
    hoursFromDate, setHoursFromDate,
    hoursToDate, setHoursToDate,
    hoursFromLabel,
    hoursToLabel,
    emergencyNumber, setEmergencyNumber,
    housingPhone, setHousingPhone,
    housingBuilding, setHousingBuilding,
    transportPhone, setTransportPhone,
    transportBuilding, setTransportBuilding,
    familyPhone, setFamilyPhone,
    familyBuilding, setFamilyBuilding,
    website, setWebsite,
    notes, setNotes,
    isSubmitting,
    handleSubmit,
  } = usePartnerSetup();
  const { handleChangeRole, isChangingRole } = useChangeRole();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom + 100, 120) }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 20) }]}>
          <View style={styles.logoRow}>
            <HouseOpsLogo width={28} height={28} />
            <Text style={styles.logoText}>HouseOps</Text>
          </View>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        </View>

        {/* Step label */}
        <Text style={styles.stepLabel}>STEP 2 OF 2</Text>
        <Text style={styles.screenTitle}>Installation Setup</Text>
        <Text style={styles.screenSubtitle}>
          Provide your base information to help military families find and connect with your installation.
        </Text>

        {/* ── Basic Information ─────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Basic Information</Text>

          <Field
            label="Installation Name"
            required
            placeholder="e.g. Fort Liberty (formerly Fort Bragg)"
            iconName="business-outline"
            value={installationName}
            onChangeText={setInstallationName}
          />

          <PlaceAutocompleteInput
            label="Address"
            value={address}
            onChangeText={setAddress}
            onSelectPlace={handleSelectAddress}
            placeholder="Search installation address"
            leftIconName="location-outline"
            rightIcon={
              <Pressable onPress={handleUseCurrentLocation} style={styles.gpsButton}>
                {isLocating ? (
                  <ActivityIndicator size="small" color="#1E3A5F" />
                ) : (
                  <Ionicons name="navigate" size={15} color="#1E3A5F" />
                )}
              </Pressable>
            }
          />

          {!!gpsLocation && (
            <View style={styles.gpsPreview}>
              <Ionicons name="navigate-outline" size={14} color="#6B7C93" />
              <Text style={styles.gpsPreviewText}>{gpsLocation}</Text>
            </View>
          )}

          <BranchDropdown value={branch} onSelect={setBranch} />
        </View>

        {/* ── Operations ────────────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Operations</Text>

          <View style={styles.fieldWrap}>
            <Text style={styles.label}>Operating Hours *</Text>
            <View style={styles.hoursRow}>
              <TimePickerInput
                label="From"
                value={hoursFromLabel}
                selectedTime={hoursFromDate}
                onSelectTime={setHoursFromDate}
              />
              <TimePickerInput
                label="To"
                value={hoursToLabel}
                selectedTime={hoursToDate}
                onSelectTime={setHoursToDate}
              />
            </View>
          </View>

          <Field
            label="Emergency Number"
            required
            placeholder="+1 (910) 396-0000"
            iconName="call-outline"
            value={emergencyNumber}
            onChangeText={setEmergencyNumber}
            keyboardType="phone-pad"
          />
        </View>

        {/* ── Key Offices ───────────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Key Offices</Text>

          <OfficeRow
            label="Housing Office"
            iconName="home-outline"
            phone={housingPhone}
            onPhoneChange={setHousingPhone}
            building={housingBuilding}
            onBuildingChange={setHousingBuilding}
          />

          <View style={styles.divider} />

          <OfficeRow
            label="Transportation Office"
            iconName="car-outline"
            phone={transportPhone}
            onPhoneChange={setTransportPhone}
            building={transportBuilding}
            onBuildingChange={setTransportBuilding}
          />

          <View style={styles.divider} />

          <OfficeRow
            label="Family Support Center"
            iconName="people-outline"
            phone={familyPhone}
            onPhoneChange={setFamilyPhone}
            building={familyBuilding}
            onBuildingChange={setFamilyBuilding}
          />
        </View>

        {/* ── Additional Details ────────────────────────────── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>Additional Details</Text>

          <Field
            label="Official Website"
            placeholder="https://website.mil"
            iconName="globe-outline"
            value={website}
            onChangeText={setWebsite}
            keyboardType="url"
          />

          <Field
            label="Additional Notes"
            placeholder="Add any additional information..."
            iconName="document-text-outline"
            value={notes}
            onChangeText={setNotes}
            multiline
            maxLength={250}
          />
        </View>

        {/* Footer CTA */}
        <View style={[styles.footer]}>
          <Pressable
            onPress={handleSubmit}
            disabled={isSubmitting}
            style={({ pressed }) => [styles.submitWrapper, pressed && styles.pressed]}
          >
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitBtn}
            >
              {isSubmitting
                ? <Text style={styles.submitText}>Saving...</Text>
                : <Text style={styles.submitText}>Save Changes</Text>
              }
            </LinearGradient>
          </Pressable>
        </View>
        <Pressable
          onPress={handleChangeRole}
          disabled={isChangingRole}
          style={{ alignItems: 'center', paddingVertical: 16 }}
          hitSlop={8}
        >
          <Text style={{ fontSize: 13, fontWeight: '500', color: '#6B7280', textDecorationLine: 'underline' }}>
            {isChangingRole ? 'Changing...' : 'Change Role'}
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenWrapper>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingBottom: 8,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoText: { fontSize: 20, fontWeight: '700', color: '#163B73', letterSpacing: -0.5 },
  backText: { fontSize: 14, fontWeight: '600', color: '#275DAD' },

  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8, gap: 16 },

  stepLabel: {
    fontSize: 11, fontWeight: '700', color: '#275DAD',
    letterSpacing: 1.1, textTransform: 'uppercase', marginBottom: 2,
  },
  screenTitle: {
    fontSize: 26, fontWeight: '700', color: '#111827',
    letterSpacing: -0.5, marginBottom: 4,
  },
  screenSubtitle: {
    fontSize: 13, color: '#6B7280', lineHeight: 20, marginBottom: 4,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    gap: 18,
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  sectionLabel: {
    fontSize: 11, fontWeight: '500', color: '#65748B',
    letterSpacing: 0.88, textTransform: 'uppercase',
  },

  fieldWrap: { gap: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'center' },
  label: { fontSize: 13, fontWeight: '500', color: '#65748B', lineHeight: 20 },
  required: { fontSize: 13, fontWeight: '500', color: '#E53935' },
  inputBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18, borderColor: '#E8EDF5',
    borderRadius: 16, paddingHorizontal: 16,
    height: 56, gap: 12,
  },
  inputBoxMulti: { height: 'auto', minHeight: 120, alignItems: 'flex-start', paddingVertical: 14 },
  inputIcon: { flexShrink: 0 },
  input: { flex: 1, fontSize: 16, fontWeight: '500', color: '#1E3A5F' },
  inputMulti: { textAlignVertical: 'top', minHeight: 96 },
  charCount: { fontSize: 12, color: '#A7B0C2', alignSelf: 'flex-end' },

  gpsButton: {
    width: 36, height: 36, borderRadius: 999,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(30, 58, 95, 0.07)',
  },
  gpsPreview: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    marginTop: -8,
  },
  gpsPreviewText: { fontSize: 12, color: '#6B7C93' },

  dropdownList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.18, borderColor: '#E8EDF5',
    borderRadius: 16, marginTop: 4, overflow: 'hidden',
  },
  dropdownOption: { paddingVertical: 12, paddingHorizontal: 16 },
  dropdownOptionText: { fontSize: 14, fontWeight: '500', color: '#1E3A5F' },

  hoursRow: { flexDirection: 'row', gap: 8 },

  officeWrap: { gap: 8 },
  officeLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  officeLabel: { fontSize: 13, fontWeight: '500', color: '#65748B' },
  officeInputRow: { flexDirection: 'row', gap: 12 },
  officeInputBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F8FAFD',
    borderWidth: 1.18, borderColor: '#E8EDF5',
    borderRadius: 20, paddingHorizontal: 12,
    height: 48, gap: 8,
  },
  officeInput: { flex: 1, fontSize: 14, fontWeight: '500', color: '#1E3A5F' },

  divider: { height: 1, backgroundColor: '#E8EDF5' },

  footer: {
    paddingHorizontal: 20, paddingTop: 12,
    backgroundColor: 'transparent',
  },
  submitWrapper: { borderRadius: 16, overflow: 'hidden' },
  submitBtn: {
    height: 52, justifyContent: 'center', alignItems: 'center', borderRadius: 16,
  },
  submitText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  pressed: { opacity: 0.8 },
});