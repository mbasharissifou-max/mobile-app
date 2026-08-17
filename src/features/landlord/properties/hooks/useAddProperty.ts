// src/features/landlord/properties/hooks/useAddProperty.ts

import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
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
  militaryDiscount: false,
  militaryDiscountPercent: '',
};

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useAddProperty() {
  const router = useRouter();
  const toast = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<AddPropertyForm>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const totalSteps = 10;
  const sectionLabel = STEP_SECTION_LABELS[currentStep - 1] ?? '';
  const nextDest = NEXT_DESTINATION[currentStep - 1] ?? '';
  const isLastStep = currentStep === totalSteps;

const ctaLabel = isLastStep
  ? 'Publish Listing'
  : `Continue → ${nextDest}`;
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
    } else {
      router.navigate('/(landlord)/properties' as any);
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
const resetWizard = () => {
  setCurrentStep(1);

  setForm({
    ...EMPTY_FORM,
    amenities: [...EMPTY_FORM.amenities],
    utilities: [...EMPTY_FORM.utilities],
    images: [],
  });

  setError(null);
};
const handlePublish = () => {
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
  };
}