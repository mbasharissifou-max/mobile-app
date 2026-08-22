// src/features/auth/screens/PartnerSetupScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HouseOpsLogo from '@/assets/illustrations/houseops_logo.svg';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useToast } from '@/shared/hooks/useToast';
import { ROUTES } from '@/constants/routes';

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
  const toast = useToast();

  const [installationName, setInstallationName] = useState('');
  const [address, setAddress] = useState('');
  const [gpsLocation, setGpsLocation] = useState('');
  const [baseType, setBaseType] = useState('');
  const [hoursFrom, setHoursFrom] = useState('');
  const [hoursTo, setHoursTo] = useState('');
  const [emergencyNumber, setEmergencyNumber] = useState('');
  const [housingPhone, setHousingPhone] = useState('');
  const [housingBuilding, setHousingBuilding] = useState('');
  const [transportPhone, setTransportPhone] = useState('');
  const [transportBuilding, setTransportBuilding] = useState('');
  const [familyPhone, setFamilyPhone] = useState('');
  const [familyBuilding, setFamilyBuilding] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!installationName || !address || !baseType) {
      toast.error('Missing Info', 'Please fill in the required fields.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Setup Complete', 'Your installation info has been saved.');
      router.replace(ROUTES.PARTNER.HOME);
    }, 900);
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
    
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

        {/* Scrollable content */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom + 100, 120) }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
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
            <Field
              label="Address"
              required
              placeholder="Enter full address"
              iconName="location-outline"
              value={address}
              onChangeText={setAddress}
            />
            <View style={styles.fieldWrap}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>GPS Location</Text>
                <Text style={styles.required}> *</Text>
              </View>
              <View style={styles.inputBox}>
                <Ionicons name="navigate-outline" size={18} color="#A7B0C2" style={styles.inputIcon} />
                <TextInput
                  value={gpsLocation}
                  onChangeText={setGpsLocation}
                  placeholder="Latitude, Longitude"
                  placeholderTextColor="rgba(30,58,95,0.5)"
                  keyboardType="decimal-pad"
                  style={[styles.input, { flex: 1 }]}
                />
                <Pressable style={styles.gpsButton}>
                  <Ionicons name="navigate" size={16} color="#1E3A5F" />
                </Pressable>
              </View>
            </View>
            <Field
              label="Base Type"
              required
              placeholder="Select branch of service"
              iconName="shield-outline"
              value={baseType}
              onChangeText={setBaseType}
            />
          </View>

          {/* ── Operations ────────────────────────────────────── */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Operations</Text>

            <View style={styles.fieldWrap}>
              <Text style={styles.label}>Operating Hours *</Text>
              <View style={styles.labelRow}>
                <Text style={[styles.label, { marginRight: 8 }]}>From</Text>
                <Text style={styles.label}>To</Text>
              </View>
              <View style={styles.hoursRow}>
                <View style={[styles.inputBox, { flex: 1 }]}>
                  <Ionicons name="time-outline" size={18} color="#A7B0C2" style={styles.inputIcon} />
                  <TextInput
                    value={hoursFrom}
                    onChangeText={setHoursFrom}
                    placeholder="6:00 AM"
                    placeholderTextColor="#65748B"
                    style={styles.input}
                  />
                </View>
                <View style={[styles.inputBox, { flex: 1 }]}>
                  <Ionicons name="time-outline" size={18} color="#A7B0C2" style={styles.inputIcon} />
                  <TextInput
                    value={hoursTo}
                    onChangeText={setHoursTo}
                    placeholder="6:00 PM"
                    placeholderTextColor="#65748B"
                    style={styles.input}
                  />
                </View>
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
        </ScrollView>

        {/* Footer CTA */}
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>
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
    </ScreenWrapper>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1 },

  // blobs
  blueBlobTop: {
    position: 'absolute', width: 260, height: 260,
    borderRadius: 130, top: -60, right: -30,
    backgroundColor: 'rgba(39,93,173,0.10)',
  },
  blueBlobBottom: {
    position: 'absolute', width: 300, height: 300,
    borderRadius: 150, top: 400, left: -70,
    backgroundColor: 'rgba(22,59,115,0.07)',
  },
  goldBlob: {
    position: 'absolute', width: 180, height: 180,
    borderRadius: 90, top: 300, right: -20,
    backgroundColor: 'rgba(244,197,66,0.06)',
  },

  // header
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingBottom: 8,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoText: { fontSize: 20, fontWeight: '700', color: '#163B73', letterSpacing: -0.5 },
  backText: { fontSize: 14, fontWeight: '600', color: '#275DAD' },

  // scroll
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8, gap: 16 },

  // step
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

  // card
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

  // field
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

  // GPS button
  gpsButton: {
    width: 40, height: 40, borderRadius: 999,
    borderWidth: 1.18, borderColor: '#1E3A5F',
    justifyContent: 'center', alignItems: 'center',
  },

  // hours row
  hoursRow: { flexDirection: 'row', gap: 8 },

  // office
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

  // footer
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