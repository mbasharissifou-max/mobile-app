// Application form: POST /properties/:id/inquiries with move-in date,
// household size, optional phone and a message to the landlord.
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { DatePickerInput } from '@/features/auth/components/DatePickerInput';
import { useToast } from '@/shared/hooks/useToast';
import { useCreateInquiryMutation, useGetPropertyQuery } from '../services/propertiesApi';

const toIsoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export default function PropertyApplyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const toast = useToast();
  const { data: property } = useGetPropertyQuery(id as string, { skip: !id });
  const [createInquiry, { isLoading }] = useCreateInquiryMutation();

  const [moveIn, setMoveIn] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [familySize, setFamilySize] = useState(1);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const canSubmit = !!moveIn && !isLoading;

  const submit = async () => {
    if (!canSubmit || !id) return;
    try {
      await createInquiry({
        propertyId: id,
        moveInDate: toIsoDate(moveIn!),
        familySize,
        phone: phone.trim() || undefined,
        message: message.trim() || undefined,
      }).unwrap();
      toast.success('Application submitted!', 'The landlord will be in touch soon.');
      router.replace('/(military)/properties/applications' as any);
    } catch (e) {
      const err = e as { message?: string; statusCode?: number; code?: string };
      if (err.statusCode === 409 || err.code === 'CONFLICT') {
        toast.info('Already applied', err.message ?? 'You have already applied to this property.');
        router.back();
        return;
      }
      toast.error('Could not submit', err.message ?? 'Please try again.');
    }
  };

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={16} safeTop safeBottom>
      <View style={s.nav}>
        <Pressable onPress={() => router.back()} style={s.back} hitSlop={8}>
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </Pressable>
        <Text style={s.title}>Apply</Text>
      </View>
      {property ? (
        <Text style={s.property} numberOfLines={2}>
          {property.title} · {property.city}, {property.state}
        </Text>
      ) : null}

      <DatePickerInput
        label="Desired move-in date *"
        value={moveIn ? moveIn.toDateString() : ''}
        showPicker={showPicker}
        onOpenPicker={() => setShowPicker(true)}
        onClosePicker={() => setShowPicker(false)}
        selectedDate={moveIn}
        onSelectDate={(d) => {
          setMoveIn(d);
          setShowPicker(false);
        }}
      />

      <Text style={s.label}>Household size</Text>
      <View style={s.stepper}>
        <Pressable
          onPress={() => setFamilySize((n) => Math.max(1, n - 1))}
          style={s.stepBtn}
          accessibilityLabel="Decrease household size"
        >
          <Ionicons name="remove" size={18} color="#163B73" />
        </Pressable>
        <Text style={s.stepValue}>{familySize}</Text>
        <Pressable
          onPress={() => setFamilySize((n) => Math.min(20, n + 1))}
          style={s.stepBtn}
          accessibilityLabel="Increase household size"
        >
          <Ionicons name="add" size={18} color="#163B73" />
        </Pressable>
      </View>

      <Text style={s.label}>Phone (optional)</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="So the landlord can call you"
        placeholderTextColor="#94A3B8"
        keyboardType="phone-pad"
        maxLength={40}
        style={s.input}
      />

      <Text style={s.label}>Message to the landlord</Text>
      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Tell them about your family, pets, PCS orders or questions..."
        placeholderTextColor="#94A3B8"
        multiline
        maxLength={2000}
        style={[s.input, s.textArea]}
      />

      <Pressable
        onPress={submit}
        disabled={!canSubmit}
        style={[s.submit, !canSubmit && s.submitDisabled]}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={s.submitText}>Submit Application</Text>
        )}
      </Pressable>
    </ScreenWrapper>
  );
}

const s = StyleSheet.create({
  nav: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  back: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#F1F5F9',
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  property: { fontSize: 14, color: '#475569', marginBottom: 16 },
  label: {
    fontSize: 11, fontWeight: '700', color: '#6B7C93', marginTop: 16, marginBottom: 8,
    textTransform: 'uppercase', letterSpacing: 1,
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  stepBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#EFF6FF',
    alignItems: 'center', justifyContent: 'center',
  },
  stepValue: { fontSize: 18, fontWeight: '700', color: '#0F172A', minWidth: 28, textAlign: 'center' },
  input: {
    height: 48, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12,
    paddingHorizontal: 12, fontSize: 14, color: '#0F172A', backgroundColor: '#FFFFFF',
  },
  textArea: { height: 110, paddingTop: 12, textAlignVertical: 'top' },
  submit: {
    marginTop: 28, height: 50, borderRadius: 14, backgroundColor: '#163B73',
    alignItems: 'center', justifyContent: 'center',
  },
  submitDisabled: { backgroundColor: '#94A3B8' },
  submitText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
