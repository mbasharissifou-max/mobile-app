import React from 'react';
import { ScrollView, View, Text, TextInput, Pressable, Switch, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { AMENITY_OPTIONS, UTILITY_OPTIONS } from '../constants/propertyData';
import { useAddProperty } from '../hooks/useAddProperty';
import WizardProgressBar from '../components/WizardProgressBar';
import AmenityChipGrid from '../components/AmenityChipGrid';

const PROPERTY_TYPES = [
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'studio', label: 'Studio' },
];

const s = StyleSheet.create({
  label: { color: colors.textPrimary, fontSize: 14, fontWeight: '600' as const },
  input: { backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.textPrimary },
});

export default function AddPropertyScreen() {
  const insets = useSafeAreaInsets();
  const {
    currentStep, form, stepTitle, error,
    nextStep, prevStep, updateForm, toggleAmenity, toggleUtility,
    handlePublish, handleSaveDraft,
  } = useAddProperty();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <View style={{ gap: 12 }}>
            <Text style={s.label}>Property Title</Text>
            <TextInput style={s.input} value={form.title} onChangeText={(v) => updateForm('title', v)} placeholder="e.g. Sunset Ridge Apartments" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Description</Text>
            <TextInput style={[s.input, { height: 80 }]} value={form.description} onChangeText={(v) => updateForm('description', v)} placeholder="Describe your property..." multiline placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Property Type</Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {PROPERTY_TYPES.map((pt) => (
                <Pressable key={pt.value} onPress={() => updateForm('propertyType', pt.value)} style={{ paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: form.propertyType === pt.value ? colors.primary : colors.surfaceAlt }}>
                  <Text style={{ color: form.propertyType === pt.value ? '#FFFFFF' : colors.textSecondary, fontWeight: '600' }}>{pt.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      case 2:
        return (
          <View style={{ gap: 12 }}>
            <Text style={s.label}>Street Address</Text>
            <TextInput style={s.input} value={form.address} onChangeText={(v) => updateForm('address', v)} placeholder="123 Main St" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>City</Text>
            <TextInput style={s.input} value={form.city} onChangeText={(v) => updateForm('city', v)} placeholder="San Antonio" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>State</Text>
            <TextInput style={s.input} value={form.state} onChangeText={(v) => updateForm('state', v)} placeholder="TX" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>ZIP Code</Text>
            <TextInput style={s.input} value={form.zip} onChangeText={(v) => updateForm('zip', v)} placeholder="78201" keyboardType="number-pad" placeholderTextColor={colors.textMuted} />
          </View>
        );
      case 3:
        return (
          <View style={{ gap: 12 }}>
            <Text style={s.label}>Monthly Rent ($)</Text>
            <TextInput style={s.input} value={form.price} onChangeText={(v) => updateForm('price', v)} placeholder="1850" keyboardType="decimal-pad" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Security Deposit ($)</Text>
            <TextInput style={s.input} value={form.deposit} onChangeText={(v) => updateForm('deposit', v)} placeholder="1850" keyboardType="decimal-pad" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Square Footage</Text>
            <TextInput style={s.input} value={form.sqft} onChangeText={(v) => updateForm('sqft', v)} placeholder="1420" keyboardType="number-pad" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Lease Duration</Text>
            <TextInput style={s.input} value={form.leaseDuration} onChangeText={(v) => updateForm('leaseDuration', v)} placeholder="12 months" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Available From</Text>
            <TextInput style={s.input} value={form.availableFrom} onChangeText={(v) => updateForm('availableFrom', v)} placeholder="Aug 1, 2025" placeholderTextColor={colors.textMuted} />
          </View>
        );
      case 4:
        return (<View style={{ gap: 12 }}><Text style={s.label}>Amenities</Text><AmenityChipGrid options={AMENITY_OPTIONS} selected={form.amenities} onToggle={toggleAmenity} /></View>);
      case 5:
        return (
          <View style={{ gap: 12 }}>
            <Text style={s.label}>Included Utilities</Text>
            {UTILITY_OPTIONS.map((u) => (
              <View key={u} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.mutedBg }}>
                <Text style={{ color: colors.textPrimary, fontSize: 15 }}>{u}</Text>
                <Switch value={form.utilities.includes(u)} onValueChange={() => toggleUtility(u)} trackColor={{ false: colors.mutedBg, true: colors.primaryLight }} thumbColor="#FFFFFF" />
              </View>
            ))}
          </View>
        );
      case 6:
        return (
          <View style={{ gap: 12 }}>
            <Text style={s.label}>Electricity Provider (optional)</Text>
            <TextInput style={s.input} value={form.electricityProvider} onChangeText={(v) => updateForm('electricityProvider', v)} placeholder="e.g. CPS Energy" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Gas Provider (optional)</Text>
            <TextInput style={s.input} value={form.gasProvider} onChangeText={(v) => updateForm('gasProvider', v)} placeholder="e.g. Atmos Energy" placeholderTextColor={colors.textMuted} />
            <Text style={s.label}>Internet Provider (optional)</Text>
            <TextInput style={s.input} value={form.internetProvider} onChangeText={(v) => updateForm('internetProvider', v)} placeholder="e.g. Spectrum" placeholderTextColor={colors.textMuted} />
          </View>
        );
      case 7:
        return (
          <View style={{ gap: 12, alignItems: 'center' }}>
            <Pressable onPress={() => {}} style={{ width: '100%', height: 160, borderWidth: 2, borderColor: colors.mutedBg, borderStyle: 'dashed', borderRadius: 16, justifyContent: 'center', alignItems: 'center' }}>
              <Ionicons name="camera-outline" size={40} color={colors.textMuted} />
              <Text style={{ color: colors.textMuted, fontSize: 14, marginTop: 8 }}>Tap to add photos</Text>
            </Pressable>
          </View>
        );
      case 8:
        return (
          <View style={{ gap: 16 }}>
            {['Lease Sample', 'Ownership Proof', 'Other Files'].map((doc) => (
              <Pressable key={doc} onPress={() => {}} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, backgroundColor: colors.surfaceWarm, borderRadius: 16, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
                <Ionicons name="cloud-upload-outline" size={24} color={colors.primary} />
                <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '500' }}>{doc}</Text>
              </Pressable>
            ))}
          </View>
        );
      case 9:
        return (
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '600' }}>Military Discount</Text>
              <Switch value={form.militaryDiscount} onValueChange={(v) => updateForm('militaryDiscount', v)} trackColor={{ false: colors.mutedBg, true: colors.primaryLight }} thumbColor="#FFFFFF" />
            </View>
            {form.militaryDiscount ? (
              <><Text style={s.label}>Discount Percentage</Text><TextInput style={s.input} value={form.militaryDiscountPercent} onChangeText={(v) => updateForm('militaryDiscountPercent', v)} placeholder="10" keyboardType="decimal-pad" placeholderTextColor={colors.textMuted} /></>
            ) : (
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Enable to offer a discount for military families</Text>
            )}
          </View>
        );
      case 10:
        return (
          <View style={{ gap: 12 }}>
            <View style={{ backgroundColor: colors.surfaceWarm, borderRadius: 16, padding: 16, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', gap: 8 }}>
              <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '700' }}>Review Your Listing</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Type: {form.propertyType || 'Not set'}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Rent: ${form.price || '0'}/mo</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Deposit: ${form.deposit || '0'}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>City: {form.city || 'Not set'}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Sqft: {form.sqft || 'Not set'}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Amenities: {form.amenities.length} selected</Text>
            </View>
            {error && <Text style={{ color: colors.error, textAlign: 'center', marginTop: 4, fontSize: 14 }}>{error}</Text>}
          </View>
        );
      default: return null;
    }
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <View style={{ paddingTop: insets.top }}>
        <WizardProgressBar step={currentStep} totalSteps={10} title={stepTitle} onBack={prevStep} />
      </View>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}>
        {renderStep()}
      </ScrollView>
      <View style={{ position: 'absolute' as const, bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: colors.mutedBg }}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {currentStep > 1 && (
            <Pressable onPress={prevStep} style={{ flex: 1, height: 48, borderRadius: 14, backgroundColor: colors.surfaceAlt, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '600', fontSize: 15 }}>Back</Text>
            </Pressable>
          )}
          <Pressable onPress={nextStep} style={{ flex: 1, height: 48, borderRadius: 14, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 15 }}>{currentStep === 10 ? 'Publish' : 'Continue'}</Text>
          </Pressable>
        </View>
        {currentStep === 10 && (
          <Pressable 
            onPress={handleSaveDraft} 
            style={{ marginTop: 8, height: 44, borderRadius: 14, backgroundColor: colors.surfaceAlt, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text style={{ color: colors.textSecondary, fontWeight: '600', fontSize: 14 }}>Save as Draft</Text>
          </Pressable>
        )}
      </View>
    </ScreenWrapper>
  );
}