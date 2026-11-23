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
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { useCompleteServiceProviderProfileMutation, useLazyGetMeQuery } from '../services/authApi';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { ROUTES } from '@/constants/routes';

type CategoryType = 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';

const CATEGORIES: { id: CategoryType; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { id: 'moving', label: 'Moving Company', icon: 'car-outline' },
  { id: 'cleaning', label: 'Cleaning Service', icon: 'sparkles-outline' },
  { id: 'storage', label: 'Storage Facility', icon: 'cube-outline' },
  { id: 'daycare', label: 'Daycare Center', icon: 'happy-outline' },
  { id: 'school', label: 'School / Education', icon: 'school-outline' },
];

export default function ServiceProviderSetupScreen() {
  const router = useRouter();
  const toast = useToast();
  const { updateUser } = useAuth();
  const [completeProfile, { isLoading }] = useCompleteServiceProviderProfileMutation();
  const [triggerGetMe] = useLazyGetMeQuery();

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<CategoryType>('moving');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [description, setDescription] = useState('');

  const canSubmit = businessName.trim() && contactPhone.trim() && !isLoading;

  async function handleSubmit() {
    if (!canSubmit) return;
    try {
      await completeProfile({
        businessName: businessName.trim(),
        category,
        contactPhone: contactPhone.trim(),
        contactEmail: contactEmail.trim() || undefined,
        website: website.trim() || undefined,
        city: city.trim() || undefined,
        state: state.trim() || undefined,
        description: description.trim() || undefined,
      }).unwrap();

      const freshUser = await triggerGetMe().unwrap();
      await updateUser(freshUser);

      toast.success('Welcome!', 'Your service provider profile has been created.');
      router.replace(ROUTES.SERVICE_PROVIDER.HOME as any);
    } catch (err: any) {
      toast.error('Error', err?.data?.message || 'Could not complete profile setup.');
    }
  }

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={20} safeTop={false} safeBottom={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.stepText}>Step 2 of 2</Text>
          <Text style={styles.title}>Provider Profile Setup</Text>
          <Text style={styles.subtitle}>
            Register your business to connect directly with military families during relocation.
          </Text>
        </View>

        {/* Category selector */}
        <Text style={styles.sectionHeader}>Service Category</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                style={[styles.categoryCard, isSelected && styles.categoryCardSelected]}
              >
                <Ionicons
                  name={cat.icon}
                  size={20}
                  color={isSelected ? '#1E3A8A' : '#6B7280'}
                />
                <Text style={[styles.categoryLabel, isSelected && styles.categoryLabelSelected]}>
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Business details */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Business / Company Name *</Text>
          <TextInput
            value={businessName}
            onChangeText={setBusinessName}
            placeholder="e.g. Patriot Relocation & Van Lines"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Contact Phone Number *</Text>
          <TextInput
            value={contactPhone}
            onChangeText={setContactPhone}
            placeholder="(555) 000-0000"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Contact Email</Text>
          <TextInput
            value={contactEmail}
            onChangeText={setContactEmail}
            placeholder="services@example.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.fieldWrap, { flex: 2, marginRight: 8 }]}>
            <Text style={styles.fieldLabel}>City / Installation</Text>
            <TextInput
              value={city}
              onChangeText={setCity}
              placeholder="e.g. Fayetteville"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
          <View style={[styles.fieldWrap, { flex: 1 }]}>
            <Text style={styles.fieldLabel}>State</Text>
            <TextInput
              value={state}
              onChangeText={setState}
              placeholder="NC"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Website (Optional)</Text>
          <TextInput
            value={website}
            onChangeText={setWebsite}
            placeholder="https://..."
            placeholderTextColor="#9CA3AF"
            keyboardType="url"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>About Your Services &amp; Military Discount</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Tell military families about your services, certifications, response times, and experience..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            style={[styles.input, styles.textArea]}
          />
        </View>

        {/* Submit */}
        <View style={styles.footer}>
          <Pressable
            disabled={!canSubmit}
            onPress={handleSubmit}
            style={[styles.submitButton, !canSubmit && styles.submitButtonDisabled]}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitText}>Complete Registration</Text>
            )}
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 18,
  },
  stepText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 18,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    gap: 6,
  },
  categoryCardSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  categoryLabelSelected: {
    color: '#1E3A8A',
    fontWeight: '700',
  },
  fieldWrap: {
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 90,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  footer: {
    marginTop: 12,
  },
  submitButton: {
    height: 48,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#94A3B8',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
