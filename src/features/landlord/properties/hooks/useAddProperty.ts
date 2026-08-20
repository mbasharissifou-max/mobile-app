// src/features/landlord/properties/hooks/useAddProperty.ts

import { useState, useEffect, useMemo } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { useToast } from '@/shared/hooks/useToast';
import { MOCK_LANDLORD_PROPERTIES } from '../constants/propertyData';
import type { AddPropertyForm } from '../../../landlord/properties/types/property.types';

// ─── Step metadata ──────────────────────────────────────────────────────────

export const STEP_SECTION_LABELS: string[] = [
  'Basic Info',
  'Location',
  'Details',
  'Amenities',
  'Utilities',
  'Providers',
  'Images',
  'Documents',
  'Pricing',
  'Review',
];
/** Text shown on the CTA button: "Continue → <next>" */
const NEXT_DESTINATION: string[] = [
  'Location',
  'Details',
  'Amenities',
  'Utilities',
  'Providers',
  'Images',
  'Documents',
  'Pricing',
  'Review',
  '',
];

// ─── Empty form ──────────────────────────────────────────────────────────────

const EMPTY_FORM: AddPropertyForm = {
  title: '',
  description: '',
  propertyType: 'apartment',
  address: '',
  city: '',
  state: '',
  zip: '',
  price: '',
  deposit: '',
  sqft: '',
  beds: '3',
  baths: '3',
  leaseDuration: '',
  availableFrom: '',
  amenities: ['Parking'],
  utilities: ['Water'],
  electricityProvider: '',
  gasProvider: '',
  internetProvider: '',
  images: [],
  documents: {},
  militaryDiscount: false,
  militaryDiscountPercent: '',
};

/** Format a Date for display in form fields, e.g. "Mar 14, 2026" */
const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useAddProperty() {
  const router = useRouter();
  const toast = useToast();
  const { id, mode } = useLocalSearchParams<{ id?: string; mode?: string }>();

  const isEditMode = mode === 'edit' && !!id;

  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<AddPropertyForm>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  // ── Prefill form from existing property when editing ───────────────────
  useEffect(() => {
    if (!isEditMode) return;

    const existing = MOCK_LANDLORD_PROPERTIES.find((p) => p.id === id);
    if (!existing) return;

    setForm((prev) => ({
      ...prev,
      title: existing.title,
      address: existing.address,
      city: existing.city,
      state: existing.state,
      zip: existing.zip,
      price: String(existing.price),
      sqft: String(existing.sqft),
      beds: String(existing.beds),
      baths: String(existing.baths),
      availableFrom: existing.availableFrom,
      amenities: existing.amenities?.length ? existing.amenities : prev.amenities,
      images: existing.images ?? [],
    }));
    // Only run when the target property id changes, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode]);

  // ── Availability date picker state ──────────────────────────────────────
  const [showAvailabilityPicker, setShowAvailabilityPicker] = useState(false);
  const [availabilityDate, setAvailabilityDate] = useState<Date | null>(null);

  const totalSteps = 10;
  const sectionLabel = STEP_SECTION_LABELS[currentStep - 1] ?? '';
  const nextDest = NEXT_DESTINATION[currentStep - 1] ?? '';
  const isLastStep = currentStep === totalSteps;

  // ── Edit-aware copy ──────────────────────────────────────────────────────
  const screenTitle = isEditMode ? 'Edit Property' : 'Add Property';

  const ctaLabel = isLastStep
    ? (isEditMode ? 'Save Changes' : 'Publish Listing')
    : `Continue → ${nextDest}`;

  const publishButtonLabel = isEditMode ? 'Save Changes' : 'Publish';

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
      setError(null);
    } else {
      handlePublish();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
      setError(null);
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(landlord)/properties' as any);
    }
  };

  const updateForm = (field: keyof AddPropertyForm, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (name: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(name)
        ? prev.amenities.filter((a) => a !== name)
        : [...prev.amenities, name],
    }));
  };

  const toggleUtility = (name: string) => {
    setForm((prev) => ({
      ...prev,
      utilities: prev.utilities.includes(name)
        ? prev.utilities.filter((u) => u !== name)
        : [...prev.utilities, name],
    }));
  };

  // ── Availability date ───────────────────────────────────────────────────
  const selectAvailabilityDate = (date: Date) => {
    setAvailabilityDate(date);
    updateForm('availableFrom', formatDate(date));
  };

  // ── Image picker (Step 7 · Property Images) ────────────────────────────
  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      toast.error('Permission needed', 'Allow photo library access to add images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.length) {
      const uris = result.assets.map((a) => a.uri);
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uris] }));
    }
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // ── Document picker (Step 8 · Documents) ────────────────────────────────
  const pickDocument = async (docType: 'lease' | 'ownership' | 'other') => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets?.length) {
        const file = result.assets[0];
        setForm((prev) => ({
          ...prev,
          documents: {
            ...prev.documents,
            [docType]: { uri: file.uri, name: file.name },
          },
        }));
      }
    } catch {
      toast.error('Upload failed', 'Could not select that file. Please try again.');
    }
  };

  const removeDocument = (docType: 'lease' | 'ownership' | 'other') => {
    setForm((prev) => {
      const next = { ...prev.documents };
      delete next[docType];
      return { ...prev, documents: next };
    });
  };

  const resetWizard = () => {
    setCurrentStep(1);

    setForm({
      ...EMPTY_FORM,
      amenities: [...EMPTY_FORM.amenities],
      utilities: [...EMPTY_FORM.utilities],
      images: [],
      documents: {},
    });

    setAvailabilityDate(null);
    setError(null);
  };

  const handlePublish = () => {
    if (isEditMode) {
      toast.success(
        'Property Updated',
        'Your changes have been saved.'
      );
      resetWizard();
      router.replace('/(landlord)/properties' as any);
      return;
    }

    toast.success(
      'Property Submitted',
      'Your property has been submitted for verification.'
    );

    resetWizard();

    router.replace('/(landlord)/verification' as any);
  };

  const handleSaveDraft = () => {
    toast.success(
      'Draft Saved',
      'Your property has been saved as a draft.'
    );

    resetWizard();

    router.replace('/(landlord)/properties' as any);
  };

  return {
    currentStep,
    totalSteps,
    sectionLabel,
    ctaLabel,
    isLastStep,
    form,
    error,
    nextStep,
    prevStep,
    updateForm,
    toggleAmenity,
    toggleUtility,
    handlePublish,
    handleSaveDraft,

    // Edit-mode awareness
    isEditMode,
    screenTitle,
    publishButtonLabel,

    // Availability date picker
    showAvailabilityPicker,
    setShowAvailabilityPicker,
    availabilityDate,
    selectAvailabilityDate,

    // Images
    pickImages,
    removeImage,

    // Documents
    pickDocument,
    removeDocument,
  };
}