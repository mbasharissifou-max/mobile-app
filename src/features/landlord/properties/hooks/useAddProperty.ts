// src/features/landlord/properties/hooks/useAddProperty.ts

import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

import { useToast } from '@/shared/hooks/useToast';
import { MOCK_LANDLORD_PROPERTIES } from '../constants/propertyData';
import type { AddPropertyForm } from '../../../landlord/properties/types/property.types';

// ─────────────────────────────────────────────────────────────────────────────
// Step metadata
// ─────────────────────────────────────────────────────────────────────────────

export const STEP_SECTION_LABELS = [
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
] as const;

const NEXT_DESTINATION = [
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
] as const;

const TOTAL_STEPS = STEP_SECTION_LABELS.length;

// ─────────────────────────────────────────────────────────────────────────────
// Empty form
// ─────────────────────────────────────────────────────────────────────────────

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

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const parseFormDate = (value?: string | null): Date | null => {
  if (!value) {
    return null;
  }

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useAddProperty() {
  const router = useRouter();
  const toast = useToast();

  const params = useLocalSearchParams<{
    id?: string | string[];
    mode?: string | string[];
  }>();

  // Expo Router params can technically be string[].
  const propertyId = Array.isArray(params.id) ? params.id[0] : params.id;
  const mode = Array.isArray(params.mode) ? params.mode[0] : params.mode;

  const isEditMode = mode === 'edit' && Boolean(propertyId);

  // ─────────────────────────────────────────────────────────────────────────
  // State
  // ─────────────────────────────────────────────────────────────────────────

  const [currentStep, setCurrentStep] = useState(1);

  const [form, setForm] = useState<AddPropertyForm>(() => ({
    ...EMPTY_FORM,
    amenities: [...EMPTY_FORM.amenities],
    utilities: [...EMPTY_FORM.utilities],
    images: [],
    documents: {},
  }));

  const [error, setError] = useState<string | null>(null);

  const [showAvailabilityPicker, setShowAvailabilityPicker] =
    useState(false);

  const [availabilityDate, setAvailabilityDate] =
    useState<Date | null>(null);

  // ─────────────────────────────────────────────────────────────────────────
  // Derived values
  // ─────────────────────────────────────────────────────────────────────────

  const sectionLabel =
    STEP_SECTION_LABELS[currentStep - 1] ?? '';

  const nextDestination =
    NEXT_DESTINATION[currentStep - 1] ?? '';

  const isLastStep = currentStep === TOTAL_STEPS;

  const screenTitle = isEditMode
    ? 'Edit Property'
    : 'Add Property';

  const ctaLabel = isLastStep
    ? isEditMode
      ? 'Save Changes'
      : 'Publish Listing'
    : `Continue → ${nextDestination}`;

  const publishButtonLabel = isEditMode
    ? 'Save Changes'
    : 'Publish';

  // ─────────────────────────────────────────────────────────────────────────
  // Prefill form when editing
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!isEditMode || !propertyId) {
      return;
    }

    const existing = MOCK_LANDLORD_PROPERTIES.find(
      (property) => property.id === propertyId
    );

    if (!existing) {
      setError('Property not found.');
      return;
    }

    const existingAvailableDate = parseFormDate(
      existing.availableFrom
    );

    setForm((previous) => ({
      ...previous,

      title: existing.title ?? '',
      address: existing.address ?? '',
      city: existing.city ?? '',
      state: existing.state ?? '',
      zip: existing.zip ?? '',

      price:
        existing.price !== undefined && existing.price !== null
          ? String(existing.price)
          : '',

      sqft:
        existing.sqft !== undefined && existing.sqft !== null
          ? String(existing.sqft)
          : '',

      beds:
        existing.beds !== undefined && existing.beds !== null
          ? String(existing.beds)
          : previous.beds,

      baths:
        existing.baths !== undefined && existing.baths !== null
          ? String(existing.baths)
          : previous.baths,

      availableFrom: existing.availableFrom ?? '',

      amenities:
        existing.amenities?.length
          ? [...existing.amenities]
          : [...previous.amenities],

      images: existing.images
        ? [...existing.images]
        : [],
    }));

    setAvailabilityDate(existingAvailableDate);
    setCurrentStep(1);
    setError(null);
  }, [isEditMode, propertyId]);

  // ─────────────────────────────────────────────────────────────────────────
  // Form helpers
  // ─────────────────────────────────────────────────────────────────────────

  const updateForm = <K extends keyof AddPropertyForm>(
    field: K,
    value: AddPropertyForm[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleAmenity = (name: string) => {
    setForm((previous) => {
      const exists = previous.amenities.includes(name);

      return {
        ...previous,
        amenities: exists
          ? previous.amenities.filter(
              (amenity) => amenity !== name
            )
          : [...previous.amenities, name],
      };
    });
  };

  const toggleUtility = (name: string) => {
    setForm((previous) => {
      const exists = previous.utilities.includes(name);

      return {
        ...previous,
        utilities: exists
          ? previous.utilities.filter(
              (utility) => utility !== name
            )
          : [...previous.utilities, name],
      };
    });
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Availability date
  // ─────────────────────────────────────────────────────────────────────────

  const selectAvailabilityDate = (date: Date) => {
    setAvailabilityDate(date);
    updateForm('availableFrom', formatDate(date));
    setShowAvailabilityPicker(false);
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Navigation
  // ─────────────────────────────────────────────────────────────────────────

  const nextStep = () => {
    setError(null);

    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((previous) => previous + 1);
      return;
    }

    handlePublish();
  };

  const prevStep = () => {
    setError(null);

    if (currentStep > 1) {
      setCurrentStep((previous) => previous - 1);
      return;
    }

    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(landlord)/properties' as never);
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Images
  // ─────────────────────────────────────────────────────────────────────────

  const pickImages = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permission.status !== 'granted') {
        toast.error(
          'Permission needed',
          'Allow photo library access to add images.'
        );
        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsMultipleSelection: true,
          quality: 0.8,
        });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const selectedUris = result.assets
        .map((asset) => asset.uri)
        .filter(Boolean);

      if (!selectedUris.length) {
        return;
      }

      setForm((previous) => ({
        ...previous,
        images: [
          ...previous.images,
          ...selectedUris,
        ],
      }));
    } catch {
      toast.error(
        'Image selection failed',
        'Could not select images. Please try again.'
      );
    }
  };

  const removeImage = (index: number) => {
    setForm((previous) => ({
      ...previous,
      images: previous.images.filter(
        (_, imageIndex) => imageIndex !== index
      ),
    }));
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Documents
  // ─────────────────────────────────────────────────────────────────────────

  type DocumentType =
    | 'lease'
    | 'ownership'
    | 'other';

  const pickDocument = async (
    docType: DocumentType
  ) => {
    try {
      const result =
        await DocumentPicker.getDocumentAsync({
          type: [
            'application/pdf',
            'image/*',
          ],
          multiple: false,
          copyToCacheDirectory: true,
        });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const file = result.assets[0];

      setForm((previous) => ({
        ...previous,
        documents: {
          ...previous.documents,
          [docType]: {
            uri: file.uri,
            name: file.name,
          },
        },
      }));
    } catch {
      toast.error(
        'Upload failed',
        'Could not select that file. Please try again.'
      );
    }
  };

  const removeDocument = (
    docType: DocumentType
  ) => {
    setForm((previous) => {
      const documents = {
        ...previous.documents,
      };

      delete documents[docType];

      return {
        ...previous,
        documents,
      };
    });
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Reset
  // ─────────────────────────────────────────────────────────────────────────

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
    setShowAvailabilityPicker(false);
    setError(null);
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Publish / Save
  // ─────────────────────────────────────────────────────────────────────────

  const handlePublish = () => {
    setError(null);

    if (isEditMode) {
      toast.success(
        'Property Updated',
        'Your changes have been saved.'
      );

      resetWizard();

      router.replace(
        '/(landlord)/properties' as never
      );

      return;
    }

    toast.success(
      'Property Submitted',
      'Your property has been submitted for verification.'
    );

    resetWizard();

    router.replace(
      '/(landlord)/verification' as never
    );
  };

  const handleSaveDraft = () => {
    setError(null);

    toast.success(
      'Draft Saved',
      'Your property has been saved as a draft.'
    );

    resetWizard();

    router.replace(
      '/(landlord)/properties' as never
    );
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Return
  // ─────────────────────────────────────────────────────────────────────────

  return {
    // Wizard
    currentStep,
    totalSteps: TOTAL_STEPS,
    sectionLabel,
    ctaLabel,
    isLastStep,

    // Form
    form,
    error,
    updateForm,
    toggleAmenity,
    toggleUtility,

    // Navigation
    nextStep,
    prevStep,

    // Publish / Draft
    handlePublish,
    handleSaveDraft,

    // Edit mode
    isEditMode,
    screenTitle,
    publishButtonLabel,

    // Availability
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