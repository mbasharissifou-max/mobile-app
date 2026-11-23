// src/features/military/properties/screens/AddPropertyScreen.tsx

import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Image,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useAddProperty } from '../hooks/useAddProperty';
import { DatePickerInput } from '@/features/auth/components/DatePickerInput';
import { useListUtilityProvidersQuery } from '@/features/military/utilities/services/utilityApi';
import { servesState } from '@/shared/utils/usStates';

// ─────────────────────────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────────────────────────

const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'studio', label: 'Studio' },
] as const;

const DOCUMENT_TYPES = [
  {
    id: 'lease',
    label: 'Utility Bill',
    description: 'Recent electricity, water or gas bill',
    icon: 'document-text-outline',
  },
  {
    id: 'ownership',
    label: 'Ownership Documents',
    description: 'Deed or title document',
    icon: 'document-outline',
  },
  {
    id: 'other',
    label: 'Address Proof',
    description: 'Document showing the property address',
    icon: 'cloud-upload-outline',
  },
] as const;

const STEP4_AMENITIES = [
  {
    value: 'Parking',
    label: 'Parking',
    icon: 'car-outline',
  },
  {
    value: 'Laundry',
    label: 'Laundry',
    icon: 'shirt-outline',
  },
  {
    value: 'Pet Friendly',
    label: 'Pet Friendly',
    icon: 'paw-outline',
  },
  {
    value: 'Furnished',
    label: 'Furnished',
    icon: 'bed-outline',
  },
  {
    value: 'Internet Ready',
    label: 'Internet Ready',
    icon: 'wifi-outline',
  },
  {
    value: 'Parking Secondary',
    label: 'Parking',
    icon: 'car-sport-outline',
  },
  {
    value: 'Military Discount',
    label: 'Military Discount',
    icon: 'medal-outline',
  },
  {
    value: 'Smoking',
    label: 'Smoking',
    icon: 'ban-outline',
  },
] as const;

const STEP5_UTILITIES = [
  {
    value: 'Electricity',
    label: 'Electricity Included',
    icon: 'flash-outline',
  },
  {
    value: 'Gas',
    label: 'Gas Included',
    icon: 'flame-outline',
  },
  {
    value: 'Water',
    label: 'Water Included',
    icon: 'water-outline',
  },
  {
    value: 'Internet',
    label: 'Internet Included',
    icon: 'wifi-outline',
  },
  {
    value: 'Trash',
    label: 'Trash Included',
    icon: 'trash-outline',
  },
  {
    value: 'HOA',
    label: 'HOA Included',
    icon: 'business-outline',
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Form Input
// ─────────────────────────────────────────────────────────────────────────────

function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  autoCapitalize = 'sentences',
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  multiline?: boolean;
  numberOfLines?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}) {
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef<TextInput>(null);

  const inputHeight = multiline ? 106 : 46;

  return (
    <View style={fi.wrapper}>
      <Text style={fi.label}>{label}</Text>

      <Pressable
        onPress={() => inputRef.current?.focus()}
        style={[
          fi.box,
          {
            height: inputHeight,
            alignItems: multiline ? 'flex-start' : 'center',
          },
          focused && fi.boxFocused,
        ]}
      >
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(26, 42, 58, 0.5)"
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : undefined}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            fi.input,
            multiline && {
              paddingTop: 0,
            },
          ]}
        />
      </Pressable>
    </View>
  );
}

const fi = StyleSheet.create({
  wrapper: {
    width: '100%',
  },

  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
    marginBottom: 6,
  },

  box: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  boxFocused: {
    borderColor: 'rgba(22, 59, 115, 0.4)',
  },

  input: {
    flex: 1,
    width: '100%',
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 17,
    color: '#1A2A3A',
    padding: 0,
    margin: 0,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Stepper
// ─────────────────────────────────────────────────────────────────────────────

const PROVIDER_UTILITIES = [
  { value: 'Electricity', type: 'electricity', field: 'electricityProvider', label: 'Electricity Provider' },
  { value: 'Gas', type: 'gas', field: 'gasProvider', label: 'Gas Provider' },
  { value: 'Water', type: 'water', field: 'waterProvider', label: 'Water Provider' },
  { value: 'Internet', type: 'internet', field: 'internetProvider', label: 'Internet Provider' },
  { value: 'Trash', type: 'trash', field: 'trashProvider', label: 'Trash Provider' },
  { value: 'HOA', type: 'hoa', field: 'hoaProvider', label: 'HOA Provider' },
] as const;

// Type-to-search box for the utility providers that exist in the system.
// Nothing is listed until the landlord types; suggestions come from the backend list.
function ProviderPicker({
  label,
  type,
  state,
  selectedId,
  onSelect,
}: {
  label: string;
  type: 'electricity' | 'gas' | 'water' | 'internet' | 'trash' | 'hoa';
  state?: string;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const { data, isLoading, isError, refetch } = useListUtilityProvidersQuery();
  const [query, setQuery] = React.useState('');
  const ofType = React.useMemo(
    () => (data?.items ?? []).filter((p) => p.type === type && p.status === 'active'),
    [data, type],
  );
  // Only providers that serve this property's state are suggested.
  const options = React.useMemo(() => ofType.filter((p) => servesState(p, state)), [ofType, state]);
  const selected = ofType.find((p) => p.id === selectedId);
  const term = query.trim().toLowerCase();
  const suggestions = term
    ? options.filter((p) => p.displayName.toLowerCase().includes(term)).slice(0, 5)
    : [];
  const note = { fontFamily: 'Inter_400Regular', fontSize: 13, color: '#6B7FA3' } as const;

  return (
    <View style={fi.wrapper}>
      <Text style={fi.label}>{label}</Text>
      {selected ? (
        <View style={[fi.box, { height: 46, alignItems: 'center', justifyContent: 'space-between' }]}>
          <Text style={[fi.input, { flex: 1 }]} numberOfLines={1}>
            {selected.displayName}
          </Text>
          <Pressable onPress={() => { onSelect(''); setQuery(''); }} hitSlop={8}>
            <Ionicons name="close-circle" size={20} color="#6B7FA3" />
          </Pressable>
        </View>
      ) : isLoading ? (
        <Text style={note}>Loading providers…</Text>
      ) : isError ? (
        <Pressable onPress={() => refetch()}>
          <Text style={note}>Could not load providers. Tap to retry.</Text>
        </Pressable>
      ) : options.length === 0 ? (
        <Text style={note}>No {type} providers are available in the system yet.</Text>
      ) : (
        <View>
          <View style={[fi.box, { height: 46, alignItems: 'center' }]}>
            <Ionicons name="search" size={16} color="#6B7FA3" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={'Search ' + type + ' providers'}
              placeholderTextColor="rgba(26, 42, 58, 0.5)"
              autoCapitalize="none"
              autoCorrect={false}
              style={[fi.input, { marginLeft: 8 }]}
            />
          </View>
          {term ? (
            <View style={{ marginTop: 8, gap: 6 }}>
              {suggestions.length === 0 ? (
                <Text style={note}>No provider matches your search.</Text>
              ) : (
                suggestions.map((p) => (
                  <Pressable
                    key={p.id}
                    onPress={() => { onSelect(p.id); setQuery(''); }}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderWidth: 1,
                      borderColor: 'rgba(22, 59, 115, 0.1)',
                      borderRadius: 14,
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                    }}
                  >
                    <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 14, color: '#1A2A3A' }}>
                      {p.displayName}
                    </Text>
                    {p.coverageArea ? <Text style={note}>{p.coverageArea}</Text> : null}
                  </Pressable>
                ))
              )}
            </View>
          ) : (
            <Text style={[note, { marginTop: 6 }]}>Start typing to see matching providers.</Text>
          )}
        </View>
      )}
    </View>
  );
}

function StepperField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const numericValue = Number.parseInt(value || '0', 10) || 0;

  const decrease = () => {
    onChange(String(Math.max(0, numericValue - 1)));
  };

  const increase = () => {
    onChange(String(numericValue + 1));
  };

  return (
    <View style={stepperStyles.wrapper}>
      <Text style={stepperStyles.label}>{label}</Text>

      <View style={stepperStyles.control}>
        <Pressable
          onPress={decrease}
          style={stepperStyles.button}
          hitSlop={4}
        >
          <Text style={stepperStyles.buttonText}>−</Text>
        </Pressable>

        <View style={stepperStyles.valueWrap}>
          <Text style={stepperStyles.valueText}>
            {numericValue}
          </Text>
        </View>

        <Pressable
          onPress={increase}
          style={stepperStyles.button}
          hitSlop={4}
        >
          <Text style={stepperStyles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const stepperStyles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
    marginBottom: 6,
  },

  control: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,
    overflow: 'hidden',
  },

  button: {
    width: 45,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    lineHeight: 28,
    color: '#163B73',
    textAlign: 'center',
  },

  valueWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  valueText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    textAlign: 'center',
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Pricing Input
// ─────────────────────────────────────────────────────────────────────────────

function PricingInput({
  label,
  value,
  onChangeText,
  placeholder,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
}) {
  return (
    <View style={pricingStyles.wrapper}>
      <Text style={pricingStyles.label}>{label}</Text>

      <View style={pricingStyles.inputContainer}>
        <View style={pricingStyles.currencyWrap}>
          <Text style={pricingStyles.currency}>$</Text>
        </View>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="rgba(26, 42, 58, 0.5)"
          keyboardType="numeric"
          style={pricingStyles.input}
        />
      </View>
    </View>
  );
}

const pricingStyles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginTop: 16,
  },

  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
    marginBottom: 6,
  },

  inputContainer: {
    width: '100%',
    height: 46.32,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  currencyWrap: {
    width: 44,
    paddingHorizontal: 16,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  currency: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    lineHeight: 28,
    color: '#6B7FA3',
  },

  input: {
    flex: 1,
    height: 44,
    paddingLeft: 0,
    paddingRight: 16,
    paddingVertical: 12,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────────────────────────

export default function AddPropertyScreen() {
  const insets = useSafeAreaInsets();

  const {
    currentStep,
    totalSteps,
    sectionLabel,
    ctaLabel,
    form,
    error,
    nextStep,
    prevStep,
    updateForm,
    toggleAmenity,
    toggleUtility,
    handlePublish,
    handleSaveDraft,
    isEditMode,
    screenTitle,
    publishButtonLabel,
    showAvailabilityPicker,
    setShowAvailabilityPicker,
    availabilityDate,
    selectAvailabilityDate,
    pickImages,
    removeImage,
        pickDocument,
    removeDocument,
    isSubmitting,
    isLocating,
    pickLocation,
  } = useAddProperty();

  const progress = currentStep / totalSteps;

  const renderStep = () => {
    switch (currentStep) {
      // ───────────────────────────────────────────────────────────────────
      // STEP 1 - Basic Information
      // ───────────────────────────────────────────────────────────────────

      case 1:
        return (
          <View style={s.stepBody}>
            <Text style={s.sectionHeading}>
              Basic Information
            </Text>

            <View style={s.fieldWrap}>
              <FormInput
                label="Property Name"
                value={form.title}
                onChangeText={(v) => updateForm('title', v)}
                placeholder="e.g. Sunny 3 BR near the base"
                autoCapitalize="words"
              />
            </View>

            <View style={s.fieldWrap}>
              <DatePickerInput
                label="Availability Date"
                value={form.availableFrom}
                showPicker={showAvailabilityPicker}
                onOpenPicker={() =>
                  setShowAvailabilityPicker(true)
                }
                onClosePicker={() =>
                  setShowAvailabilityPicker(false)
                }
                selectedDate={availabilityDate}
                onSelectDate={selectAvailabilityDate}
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="Description"
                value={form.description}
                onChangeText={(v) =>
                  updateForm('description', v)
                }
                placeholder="Describe your property..."
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={s.fieldWrap}>
              <Text style={fi.label}>
                Property Type
              </Text>

              <View style={s.typeGrid}>
                <View style={s.typeRow}>
                  {PROPERTY_TYPES.slice(0, 2).map((pt) => {
                    const active =
                      form.propertyType === pt.value;

                    return (
                      <Pressable
                        key={pt.value}
                        onPress={() =>
                          updateForm(
                            'propertyType',
                            pt.value
                          )
                        }
                        style={[
                          s.typeBtn,
                          active && s.typeBtnActive,
                        ]}
                      >
                        <Text
                          style={[
                            s.typeBtnText,
                            active &&
                              s.typeBtnTextActive,
                          ]}
                        >
                          {pt.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <View style={s.typeRow}>
                  {PROPERTY_TYPES.slice(2).map((pt) => {
                    const active =
                      form.propertyType === pt.value;

                    return (
                      <Pressable
                        key={pt.value}
                        onPress={() =>
                          updateForm(
                            'propertyType',
                            pt.value
                          )
                        }
                        style={[
                          s.typeBtn,
                          active && s.typeBtnActive,
                        ]}
                      >
                        <Text
                          style={[
                            s.typeBtnText,
                            active &&
                              s.typeBtnTextActive,
                          ]}
                        >
                          {pt.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 2 - Location
      // ───────────────────────────────────────────────────────────────────

      case 2:
        return (
          <View style={s.stepBody}>
            <Text style={s.sectionHeading}>
              Location
            </Text>

            <View style={s.fieldWrap}>
              <FormInput
                label="Street Address"
                value={form.address}
                onChangeText={(v) =>
                  updateForm('address', v)
                }
                placeholder="Enter street address"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="City"
                value={form.city}
                onChangeText={(v) =>
                  updateForm('city', v)
                }
                placeholder="Enter city"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="State"
                value={form.state}
                onChangeText={(v) =>
                  updateForm('state', v)
                }
                placeholder="Enter state"
                autoCapitalize="words"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="ZIP Code"
                value={form.zip}
                onChangeText={(v) =>
                  updateForm('zip', v.replace(/\D/g, ''))
                }
                placeholder="Enter zip code"
                keyboardType="numeric"
              />
            </View>

            <View style={s.gpsSection}>
              <Text style={fi.label}>
                GPS Location
              </Text>

              <Pressable
                style={s.pickMapButton}
                onPress={pickLocation}
                disabled={isLocating}
              >
                {isLocating ? (
                  <ActivityIndicator size="small" color="#163B73" />
                ) : (
                  <Ionicons
                    name="location-outline"
                    size={16}
                    color="#163B73"
                  />
                )}

                <Text style={s.pickMapText}>
                  {isLocating ? 'Getting location…' : 'Use My Current Location'}
                </Text>
              </Pressable>
            </View>

            <View style={s.mapPreview}>
              <View
                style={[
                  s.mapRoad,
                  s.mapRoadOne,
                ]}
              />

              <View
                style={[
                  s.mapRoad,
                  s.mapRoadTwo,
                ]}
              />

              <View
                style={[
                  s.mapRoad,
                  s.mapRoadThree,
                ]}
              />

              <View style={s.mapPin}>
                <Ionicons
                  name="location"
                  size={20}
                  color="#163B73"
                />
              </View>
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 3 - Details
      // ───────────────────────────────────────────────────────────────────

      case 3:
        return (
          <View style={s.stepBody}>
            <Text style={s.sectionHeading}>
              Property Details
            </Text>

            <View style={s.fieldWrap}>
              <FormInput
                label="Monthly Rent ($)"
                value={form.price}
                onChangeText={(v) =>
                  updateForm('price', v.replace(/[^0-9.]/g, ''))
                }
                placeholder="e.g. 1850"
                keyboardType="numeric"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="Security Deposit ($)"
                value={form.deposit}
                onChangeText={(v) =>
                  updateForm('deposit', v.replace(/[^0-9.]/g, ''))
                }
                placeholder="e.g. 2500"
                keyboardType="numeric"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="Square Feet"
                value={form.sqft}
                onChangeText={(v) =>
                  updateForm('sqft', v.replace(/\D/g, ''))
                }
                placeholder="e.g. 1420"
                keyboardType="numeric"
              />
            </View>

            <View style={s.fieldWrap}>
              <FormInput
                label="Lease Duration (months)"
                value={form.leaseDuration}
                onChangeText={(v) =>
                  updateForm('leaseDuration', v.replace(/\D/g, '').slice(0, 3))
                }
                placeholder="e.g. 12"
                keyboardType="numeric"
              />
            </View>

            <View style={s.detailsStepperRow}>
              <StepperField
                label="Bedrooms"
                value={form.beds}
                onChange={(v) =>
                  updateForm('beds', v)
                }
              />

              <StepperField
                label="Bathrooms"
                value={form.baths}
                onChange={(v) =>
                  updateForm('baths', v)
                }
              />
            </View>

            {/* Availability date is chosen with the date picker in step 1 */}
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 4 - Amenities
      // ───────────────────────────────────────────────────────────────────

      case 4:
        return (
          <View style={s.stepBody}>
            <Text style={s.sectionHeading}>
              Amenities
            </Text>

            <View style={s.amenitiesGrid}>
              {STEP4_AMENITIES.map((amenity) => {
                const active =
                  form.amenities.includes(
                    amenity.value
                  );

                return (
                  <Pressable
                    key={amenity.value}
                    onPress={() =>
                      toggleAmenity(
                        amenity.value
                      )
                    }
                    style={[
                      s.amenityCard,
                      active
                        ? s.amenityCardActive
                        : s.amenityCardInactive,
                    ]}
                  >
                    <View
                      style={[
                        s.amenityIcon,
                        active
                          ? s.amenityIconActive
                          : s.amenityIconInactive,
                      ]}
                    >
                      <Ionicons
                        name={amenity.icon as any}
                        size={16}
                        color={
                          active
                            ? '#FFFFFF'
                            : '#163B73'
                        }
                      />
                    </View>

                    <Text
                      numberOfLines={1}
                      style={[
                        s.amenityCardText,
                        active &&
                          s.amenityCardTextActive,
                      ]}
                    >
                      {amenity.label}
                    </Text>

                    {active && (
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color="#163B73"
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 5 - Utilities
      // ───────────────────────────────────────────────────────────────────

      case 5:
        return (
          <View style={s.utilitiesBody}>
            <Text style={s.sectionHeading}>
              Included Utilities
            </Text>

            <View style={s.utilityCards}>
              {STEP5_UTILITIES.map((utility) => {
                const active =
                  form.utilities.includes(
                    utility.value
                  );

                return (
                  <Pressable
                    key={utility.value}
                    onPress={() =>
                      toggleUtility(
                        utility.value
                      )
                    }
                    style={[
                      s.utilityCard,
                      active &&
                        s.utilityCardActive,
                    ]}
                  >
                    <View
                      style={[
                        s.utilityIconWrap,
                        active &&
                          s.utilityIconWrapActive,
                      ]}
                    >
                      <Ionicons
                        name={utility.icon as any}
                        size={18}
                        color={
                          active
                            ? '#FFFFFF'
                            : '#163B73'
                        }
                      />
                    </View>

                    <Text
                      style={s.utilityCardText}
                    >
                      {utility.label}
                    </Text>

                    <View
                      style={[
                        s.utilitySelectCircle,
                        active &&
                          s.utilitySelectCircleActive,
                      ]}
                    >
                      {active && (
                        <Ionicons
                          name="checkmark"
                          size={13}
                          color="#FFFFFF"
                        />
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 6 - Providers
      // ───────────────────────────────────────────────────────────────────

      case 6:
        return (
          <View style={s.providersBody}>
            <Text style={s.sectionHeading}>
              Preferred Utility Providers
            </Text>

            <View style={s.providerField}>
              {PROVIDER_UTILITIES.filter((u) => form.utilities.includes(u.value)).length === 0 ? (
                <Text style={{ fontFamily: 'Inter_400Regular', fontSize: 13, color: '#6B7FA3' }}>
                  No utilities were marked as included in the previous step, so there are no providers to choose.
                </Text>
              ) : null}
              {PROVIDER_UTILITIES.filter((u) => form.utilities.includes(u.value)).map((u) => (
                <View key={u.value} style={{ marginBottom: 14 }}>
                  <ProviderPicker
                    label={u.label}
                    type={u.type}
                    state={form.state}
                    selectedId={form[u.field]}
                    onSelect={(id) => updateForm(u.field, id)}
                  />
                </View>
              ))}
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 7 - Images
      // ───────────────────────────────────────────────────────────────────

      case 7:
        return (
          <View style={s.imagesBody}>
            <Text style={s.sectionHeading}>
              Property Images
            </Text>

            <Pressable
              style={s.imageUploadZone}
              onPress={pickImages}
            >
              <View style={s.imageUploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={24}
                  color="#163B73"
                />
              </View>

              <Text
                style={s.imageUploadTitle}
              >
                Drag & Drop photos here
              </Text>

              <Text style={s.imageUploadSub}>
                or tap to browse from gallery
              </Text>

              <LinearGradient
                colors={[
                  '#163B73',
                  '#275DAD',
                ]}
                start={{
                  x: 0,
                  y: 0,
                }}
                end={{
                  x: 1,
                  y: 1,
                }}
                style={
                  s.choosePhotosButton
                }
              >
                <Text
                  style={
                    s.choosePhotosText
                  }
                >
                  Choose Photos
                </Text>
              </LinearGradient>
            </Pressable>

            {form.images.length > 0 && (
              <>
                <Text
                  style={s.coverImageLabel}
                >
                  Cover Image
                </Text>

                <View
                  style={s.imagePreviewGrid}
                >
                  {form.images.map(
                    (uri, idx) => (
                      <View
                        key={`${uri}-${idx}`}
                        style={
                          s.imagePreviewCard
                        }
                      >
                        <Image
                          source={{ uri }}
                          style={
                            s.imagePreview
                          }
                          resizeMode="cover"
                        />

                        {idx === 0 && (
                          <View
                            style={
                              s.coverBadge
                            }
                          >
                            <Text
                              style={
                                s.coverBadgeText
                              }
                            >
                              Cover
                            </Text>
                          </View>
                        )}

                        <Pressable
                          style={
                            s.imageRemoveButton
                          }
                          onPress={() =>
                            removeImage(idx)
                          }
                        >
                          <Ionicons
                            name="close"
                            size={12}
                            color="#FFFFFF"
                          />
                        </Pressable>
                      </View>
                    )
                  )}

                  <Pressable
                    style={s.addImageCard}
                    onPress={pickImages}
                  >
                    <Ionicons
                      name="add"
                      size={24}
                      color="#6B7FA3"
                    />
                  </Pressable>
                </View>
              </>
            )}
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 8 - Documents
      // ───────────────────────────────────────────────────────────────────

      case 8:
        return (
          <View style={s.documentsBody}>
            <Text style={s.sectionHeading}>
              Documents
            </Text>

            <View style={s.documentsList}>
              {DOCUMENT_TYPES.map((doc) => {
                const picked =
                  form.documents[
                    doc.id as
                      | 'lease'
                      | 'ownership'
                      | 'other'
                  ];

                return (
                  <Pressable
                    key={doc.id}
                    style={
                      s.documentCard
                    }
                    onPress={() =>
                      pickDocument(
                        doc.id as
                          | 'lease'
                          | 'ownership'
                          | 'other'
                      )
                    }
                  >
                    <View
                      style={
                        s.documentMainIcon
                      }
                    >
                      <Ionicons
                        name={
                          doc.icon as any
                        }
                        size={22}
                        color="#163B73"
                      />
                    </View>

                    <View
                      style={
                        s.documentContent
                      }
                    >
                      <Text
                        style={
                          s.documentTitle
                        }
                      >
                        {doc.label}
                      </Text>

                      <Text
                        style={
                          s.documentDescription
                        }
                        numberOfLines={1}
                      >
                        {picked
                          ? picked.name
                          : doc.description}
                      </Text>
                    </View>

                    {picked ? (
                      <Pressable
                        style={
                          s.documentUploadButton
                        }
                        onPress={() =>
                          removeDocument(
                            doc.id as
                              | 'lease'
                              | 'ownership'
                              | 'other'
                          )
                        }
                        hitSlop={8}
                      >
                        <Ionicons
                          name="close"
                          size={16}
                          color="#EF4444"
                        />
                      </Pressable>
                    ) : (
                      <View
                        style={
                          s.documentUploadButton
                        }
                      >
                        <Ionicons
                          name="cloud-upload-outline"
                          size={16}
                          color="#163B73"
                        />
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 9 - Pricing
      // ───────────────────────────────────────────────────────────────────

      case 9:
        return (
          <View style={s.pricingBody}>
            <Text style={s.sectionHeading}>
              Pricing
            </Text>

            <PricingInput
              label="Monthly Rent ($)"
              value={form.price}
              onChangeText={(v) =>
                updateForm('price', v.replace(/[^0-9.]/g, ''))
              }
              placeholder="1,850"
            />

            <PricingInput
              label="Security Deposit ($)"
              value={form.deposit}
              onChangeText={(v) =>
                updateForm('deposit', v.replace(/[^0-9.]/g, ''))
              }
              placeholder="2,500"
            />
          </View>
        );

      // ───────────────────────────────────────────────────────────────────
      // STEP 10 - Review
      // ───────────────────────────────────────────────────────────────────

      case 10: {
        const propertyType = form.propertyType
          ? form.propertyType
              .charAt(0)
              .toUpperCase() +
            form.propertyType.slice(1)
          : 'Apartment';

        const sqftDisplay =
          form.sqft &&
          !Number.isNaN(Number(form.sqft))
            ? Number(
                form.sqft
              ).toLocaleString()
            : form.sqft || '—';

        const location =
          [
            form.city,
            form.state,
          ]
            .filter(Boolean)
            .join(', ') || '—';

        return (
          <View style={s.reviewBody}>
            <Text style={s.sectionHeading}>
              Review & Submit
            </Text>

            <View
              style={s.reviewPropertyCard}
            >
              {form.images[0] ? (
                <Image
                  source={{
                    uri: form.images[0],
                  }}
                  style={
                    s.reviewPropertyImage
                  }
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={
                    s.reviewPropertyImagePlaceholder
                  }
                >
                  <Ionicons
                    name="image-outline"
                    size={36}
                    color="#6B7FA3"
                  />
                </View>
              )}

              <View
                style={
                  s.reviewPropertyContent
                }
              >
                <Text
                  style={
                    s.reviewPropertyTitle
                  }
                >
                  {form.title ||
                    'Untitled Property'}
                </Text>

                <Text
                  style={
                    s.reviewPropertyMeta
                  }
                >
                  {propertyType}
                  {' • '}
                  {form.beds || '0'} bed
                  {' • '}
                  {form.baths || '0'} bath
                  {' • '}
                  {sqftDisplay} sqft
                </Text>

                <View
                  style={s.reviewBadges}
                >
                  <View
                    style={
                      s.verifiedBadge
                    }
                  >
                    <Text
                      style={
                        s.verifiedBadgeText
                      }
                    >
                      Verified
                    </Text>
                  </View>

                  <View
                    style={
                      s.availableBadge
                    }
                  >
                    <Text
                      style={
                        s.availableBadgeText
                      }
                    >
                      Available
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={s.reviewDetails}>
              <View
                style={
                  s.reviewDetailRow
                }
              >
                <Text
                  style={
                    s.reviewDetailLabel
                  }
                >
                  Monthly Rent
                </Text>

                <Text
                  style={
                    s.reviewDetailValue
                  }
                >
                  {form.price
                    ? `$${form.price}/mo`
                    : '—'}
                </Text>
              </View>

              <View
                style={
                  s.reviewDetailRow
                }
              >
                <Text
                  style={
                    s.reviewDetailLabel
                  }
                >
                  Deposit
                </Text>

                <Text
                  style={
                    s.reviewDetailValue
                  }
                >
                  {form.deposit
                    ? `$${form.deposit}`
                    : '—'}
                </Text>
              </View>

              <View
                style={
                  s.reviewDetailRow
                }
              >
                <Text
                  style={
                    s.reviewDetailLabel
                  }
                >
                  Location
                </Text>

                <Text
                  style={
                    s.reviewDetailValue
                  }
                >
                  {location}
                </Text>
              </View>

              <View
                style={
                  s.reviewDetailRow
                }
              >
                <Text
                  style={
                    s.reviewDetailLabel
                  }
                >
                  Amenities
                </Text>

                <Text
                  style={
                    s.reviewDetailValue
                  }
                >
                  {form.amenities.length}{' '}
                  selected
                </Text>
              </View>
            </View>

            <View style={s.reviewActions}>
              {!isEditMode && (
                <Pressable
                  style={
                    s.saveDraftButton
                  }
                  onPress={handleSaveDraft}
                  disabled={isSubmitting}
                >
                  <Text
                    style={
                      s.saveDraftText
                    }
                  >
                    Save Draft
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={
                  s.publishButtonWrap
                }
                onPress={handlePublish}
                disabled={isSubmitting}
              >
                <LinearGradient
                  colors={[
                    '#163B73',
                    '#275DAD',
                  ]}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 1,
                  }}
                  style={
                    s.publishButton
                  }
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={s.publishButtonText}>{publishButtonLabel}</Text>
                  )}
                </LinearGradient>
              </Pressable>
            </View>

            {error ? (
              <View
                style={s.errorBox}
              >
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color={colors.error}
                />

                <Text
                  style={s.errorText}
                >
                  {error}
                </Text>
              </View>
            ) : null}
          </View>
        );
      }

      default:
        return null;
    }
  };

  const stepScreenTitle =
    currentStep === 2
      ? 'Location'
      : currentStep === 3
        ? 'Details'
        : currentStep === 4
          ? 'Amenities'
          : currentStep === 5
            ? 'Utilities'
            : currentStep === 6
              ? 'Providers'
              : currentStep === 7
                ? 'Images'
                : currentStep === 8
                  ? 'Documents'
                  : currentStep === 9
                    ? 'Pricing'
                    : currentStep === 10
                      ? 'Review'
                      : screenTitle;

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : 'height'
          }
        >
          {/* Header */}
          <View
            style={[
              s.header,
              {
                paddingTop:
                  insets.top + 16,
              },
            ]}
          >
            <View style={s.headerLeft}>
              <Pressable
                onPress={prevStep}
                style={s.backBtn}
                hitSlop={8}
              >
                <Ionicons
                  name="arrow-back"
                  size={18}
                  color="#163B73"
                />
              </Pressable>

              <Text
                style={s.headerTitle}
              >
                {stepScreenTitle}
              </Text>
            </View>

            <View style={{ width: 36 }} />
          </View>

          {/* Progress */}
          <View style={s.progressSection}>
            <View
              style={
                s.progressLabelRow
              }
            >
              <Text
                style={s.stepLabel}
              >
                Step {currentStep} of{' '}
                {totalSteps}
              </Text>

              <Text
                style={
                  s.sectionLabel
                }
              >
                {sectionLabel}
              </Text>
            </View>

            <View
              style={s.progressMargin}
            >
              <View
                style={s.progressTrack}
              >
                <LinearGradient
                  colors={[
                    '#163B73',
                    '#275DAD',
                  ]}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 1,
                  }}
                  style={[
                    s.progressFill,
                    {
                      width: `${progress * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Content */}
          <ScrollView key={currentStep}
            style={{ flex: 1 }}
            contentContainerStyle={
              s.scrollContent
            }
            showsVerticalScrollIndicator={
              false
            }
            keyboardShouldPersistTaps="handled"
          >
            {renderStep()}
          </ScrollView>

          {/* Bottom CTA */}
          {currentStep < 10 && (
            <View
              style={[
                s.bottomBar,
                {
                  paddingBottom:
                    Math.max(
                      insets.bottom,
                      16
                    ),
                },
              ]}
            >
              <Pressable
                onPress={nextStep}
                style={s.ctaBtn}
              >
                <LinearGradient
                  colors={[
                    '#163B73',
                    '#275DAD',
                  ]}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 1,
                  }}
                  style={
                    s.ctaGradient
                  }
                >
                  <Text
                    style={s.ctaLabel}
                  >
                    {ctaLabel}
                  </Text>
                </LinearGradient>
              </Pressable>
            </View>
          )}
        </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  screenGradient: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor:
      'rgba(255, 255, 255, 0.65)',
    borderWidth: 1,
    borderColor:
      'rgba(22, 59, 115, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    lineHeight: 28,
    color: '#1A2A3A',
  },

  // Progress
  progressSection: {
    height: 62,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  progressLabelRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  stepLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#163B73',
  },

  progressMargin: {
    paddingTop: 8,
  },

  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#EEF3FA',
    overflow: 'hidden',
  },

  progressFill: {
    height: 8,
    borderRadius: 999,
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 120,
  },

  // General
  stepBody: {
    gap: 16,
  },

  sectionHeading: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    lineHeight: 28,
    color: '#1A2A3A',
    marginBottom: 0,
  },

  fieldWrap: {
    width: '100%',
  },

  detailsStepperRow: {
    flexDirection: 'row',
    gap: 12,
  },

  // Property type
  typeGrid: {
    gap: 8,
    marginTop: 6,
  },

  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },

  typeBtn: {
    flex: 1,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor:
      'rgba(22, 59, 115, 0.1)',
    backgroundColor: 'transparent',
  },

  typeBtnActive: {
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
    borderColor: '#163B73',
  },

  typeBtnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#6B7FA3',
  },

  typeBtnTextActive: {
    color: '#163B73',
  },

  // Location
  gpsSection: {
    width: '100%',
  },

  pickMapButton: {
    width: '100%',
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#163B73',
    borderRadius: 20,
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
  },

  pickMapText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#163B73',
    textAlign: 'center',
  },

  mapPreview: {
    width: '100%',
    height: 160,
    borderRadius: 20,
    backgroundColor: '#EEF3FA',
    overflow: 'hidden',
    position: 'relative',
  },

  mapRoad: {
    position: 'absolute',
    height: 10,
    borderRadius: 999,
    backgroundColor:
      'rgba(255, 255, 255, 0.9)',
  },

  mapRoadOne: {
    width: 420,
    left: -40,
    top: 44,
    transform: [
      { rotate: '10deg' },
    ],
  },

  mapRoadTwo: {
    width: 300,
    left: 70,
    top: 100,
    transform: [
      { rotate: '-18deg' },
    ],
  },

  mapRoadThree: {
    width: 240,
    left: -30,
    top: 122,
    transform: [
      { rotate: '-6deg' },
    ],
  },

  mapPin: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 38,
    height: 38,
    marginLeft: -19,
    marginTop: -19,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(255, 255, 255, 0.94)',
    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },

  // Amenities
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 8,
    rowGap: 8,
  },

  amenityCard: {
    width: '48.87%',
    height: 58.3,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
    borderRadius: 20,
    borderWidth: 1,
  },

  amenityCardInactive: {
    backgroundColor:
      'rgba(255, 255, 255, 0.85)',
    borderColor:
      'rgba(22, 59, 115, 0.1)',
  },

  amenityCardActive: {
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
    borderColor: '#163B73',
  },

  amenityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  amenityIconInactive: {
    backgroundColor: '#EEF3FA',
  },

  amenityIconActive: {
    backgroundColor: '#163B73',
  },

  amenityCardText: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#1A2A3A',
  },

  amenityCardTextActive: {
    color: '#163B73',
  },

  // Utilities
  utilitiesBody: {
    width: '100%',
  },

  utilityCards: {
    marginTop: 16,
    gap: 12,
  },

  utilityCard: {
    width: '100%',
    height: 74.34,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor:
      'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  utilityCardActive: {
    borderColor: '#163B73',
  },

  utilityIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEF3FA',
  },

  utilityIconWrapActive: {
    backgroundColor: '#163B73',
  },

  utilityCardText: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  utilitySelectCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEF3FA',
  },

  utilitySelectCircleActive: {
    backgroundColor: '#163B73',
  },

  // Providers
  providersBody: {
    width: '100%',
  },

  providerField: {
    marginTop: 16,
  },

  // Images
  imagesBody: {
    width: '100%',
  },

  imageUploadZone: {
    width: '100%',
    minHeight: 222.34,
    marginTop: 16,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor:
      'rgba(22, 59, 115, 0.024)',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#275DAD',
    borderRadius: 16,
  },

  imageUploadIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
  },

  imageUploadTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    textAlign: 'center',
  },

  imageUploadSub: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
    textAlign: 'center',
  },

  choosePhotosButton: {
    width: 113,
    height: 28,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },

  choosePhotosText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },

  coverImageLabel: {
    marginTop: 16,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  imagePreviewGrid: {
    marginTop: 8,
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 12,
    rowGap: 12,
  },

  imagePreviewCard: {
    width: '48.3%',
    height: 100,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },

  imagePreview: {
    width: '100%',
    height: '100%',
  },

  coverBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    height: 24,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(34, 197, 94, 0.12)',
    borderRadius: 20,
  },

  coverBadgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#16A34A',
  },

  imageRemoveButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(0, 0, 0, 0.5)',
  },

  addImageCard: {
    width: '48.3%',
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor:
      'rgba(22, 59, 115, 0.1)',
    borderRadius: 20,
  },

  // Documents
  documentsBody: {
    width: '100%',
    paddingBottom: 12,
  },

  documentsList: {
    marginTop: 16,
    gap: 12,
  },

  documentCard: {
    width: '100%',
    minHeight: 82.33,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor:
      'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  documentMainIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
    borderRadius: 20,
  },

  documentContent: {
    flex: 1,
    minHeight: 36,
    justifyContent: 'center',
  },

  documentTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },

  documentDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  documentUploadButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:
      'rgba(22, 59, 115, 0.07)',
    borderRadius: 20,
  },

  // Pricing
  pricingBody: {
    width: '100%',
  },

  // Review
  reviewBody: {
    width: '100%',
  },

  reviewPropertyCard: {
    width: '100%',
    marginTop: 16,
    backgroundColor:
      'rgba(255, 255, 255, 0.85)',
    borderWidth: 1,
    borderColor:
      'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    overflow: 'hidden',

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
  },

  reviewPropertyImage: {
    width: '100%',
    height: 140,
  },

  reviewPropertyImagePlaceholder: {
    width: '100%',
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEF3FA',
  },

  reviewPropertyContent: {
    padding: 16,
  },

  reviewPropertyTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    lineHeight: 24,
    color: '#1A2A3A',
  },

  reviewPropertyMeta: {
    marginTop: 2,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
  },

  reviewBadges: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  verifiedBadge: {
    height: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    justifyContent: 'center',
    backgroundColor:
      'rgba(34, 197, 94, 0.12)',
    borderRadius: 20,
  },

  verifiedBadgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#16A34A',
  },

  availableBadge: {
    height: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    justifyContent: 'center',
    backgroundColor:
      'rgba(39, 93, 173, 0.12)',
    borderRadius: 20,
  },

  availableBadgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#275DAD',
  },

  reviewDetails: {
    marginTop: 16,
  },

  reviewDetailRow: {
    minHeight: 45,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor:
      'rgba(22, 59, 115, 0.1)',
  },

  reviewDetailLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#6B7FA3',
  },

  reviewDetailValue: {
    flex: 1,
    marginLeft: 16,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    textAlign: 'right',
  },

  reviewActions: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  saveDraftButton: {
    flex: 1,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#163B73',
    borderRadius: 20,
  },

  saveDraftText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#163B73',
  },

  publishButtonWrap: {
    flex: 1,
    height: 46,
    borderRadius: 20,
    overflow: 'hidden',

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },

  publishButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  publishButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },

  // Error
  errorBox: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.errorLight,
    borderRadius: 10,
    padding: 12,
  },

  errorText: {
    flex: 1,
    fontSize: 13,
    color: colors.error,
  },

  // Bottom CTA
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 13,
  },

  ctaBtn: {
    borderRadius: 20,
    overflow: 'hidden',

    shadowColor: '#163B73',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },

  ctaGradient: {
    height: 44,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ctaLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    textAlign: 'center',
  },
});