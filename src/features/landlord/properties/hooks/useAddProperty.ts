// src/features/landlord/properties/hooks/useAddProperty.ts

import { useEffect, useState, useRef } from 'react';
import { apiErrorMessage } from '@/store/apiError';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as Location from 'expo-location';

import { useToast } from '@/shared/hooks/useToast';
import { useListUtilityProvidersQuery } from '@/features/military/utilities/services/utilityApi';
import {
  useCreateMyPropertyMutation,
  useGetMyPropertyQuery,
  useUpdateMyPropertyMutation,
  useUploadPropertyImageMutation,
  useUploadPropertyDocumentMutation,
  useSubmitMyPropertyMutation,
  type SavePropertyPayload,
} from '../services/landlordPropertiesApi';
import { mapLandlordProperty, toUiStatus } from '../utils/landlordPropertyMappers';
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

// What the admin sees on the property page for each document slot of the wizard.
const PROPERTY_DOC_LABELS: Record<string, string> = {
  ownership: 'Ownership Documents',
  lease: 'Utility Bill',
  other: 'Address Proof',
};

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
    utilities: [],

  electricityProvider: '',
  gasProvider: '',
  waterProvider: '',
  internetProvider: '',
  trashProvider: '',
  hoaProvider: '',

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

const TYPE_NAMES: Record<string, string> = {
  apartment: 'Apartment',
  house: 'House',
  condo: 'Condo',
  townhouse: 'Townhome',
  townhome: 'Townhome',
  studio: 'Studio',
};

/**
 * The form has no title field, so the listing title is built from the details
 * the landlord does enter, e.g. "3 BR Apartment – 12 Oak St".
 */
function makeTitle(f: { propertyType: string; beds: string; address: string; city: string }): string {
  const type = TYPE_NAMES[f.propertyType] ?? 'Property';
  const beds = f.beds.trim() ? `${f.beds.trim()} BR ` : '';
  const place = (f.address.trim() || f.city.trim()).slice(0, 60);
  return `${beds}${type}${place ? ` – ${place}` : ''}`.trim();
}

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

  const { data: existingData } = useGetMyPropertyQuery(propertyId ?? '', {
    skip: !isEditMode || !propertyId,
  });
  const [createProperty] = useCreateMyPropertyMutation();
  const [updateProperty] = useUpdateMyPropertyMutation();
  const [uploadImage] = useUploadPropertyImageMutation();
  const [uploadDocument] = useUploadPropertyDocumentMutation();
    const [submitProperty] = useSubmitMyPropertyMutation();
  const { data: providerData } = useListUtilityProvidersQuery();

  // A brand-new listing, or a draft / rejected listing opened for editing, is sent to
  // admin review when the landlord publishes it. Other edits just save.
  const existingStatus = existingData ? toUiStatus(existingData) : undefined;
  const publishesOnSave = !isEditMode || existingStatus === 'draft' || existingStatus === 'rejected';
  const [currentStep, setCurrentStep] = useState(1);

  const [form, setForm] = useState<AddPropertyForm>(() => ({
    ...EMPTY_FORM,
    amenities: [...EMPTY_FORM.amenities],
    utilities: [...EMPTY_FORM.utilities],
    images: [],
    documents: {},
  }));

    const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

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
    ? publishesOnSave
      ? 'Publish Listing'
      : 'Save Changes'
    : `Continue → ${nextDestination}`;

  const publishButtonLabel = publishesOnSave
    ? 'Publish'
    : 'Save Changes';

  // ─────────────────────────────────────────────────────────────────────────
  // Prefill form when editing
  // ─────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!isEditMode || !propertyId) {
      return;
    }

    if (!existingData) {
      return;
    }

    const existing = mapLandlordProperty(existingData);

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
      description: existingData.description ?? '',
      propertyType:
        existingData.propertyType === 'townhome'
          ? 'townhouse'
          : ((existingData.propertyType as AddPropertyForm['propertyType']) ?? previous.propertyType),
      deposit:
        existingData.deposit != null ? String(Math.round(existingData.deposit / 100)) : '',
      leaseDuration:
        existingData.leaseMonths != null ? String(existingData.leaseMonths) : '',
      electricityProvider:
        (existingData as unknown as { electricityProviderId?: string | null })
          .electricityProviderId ?? '',
      gasProvider:
        (existingData as unknown as { gasProviderId?: string | null }).gasProviderId ?? '',
      waterProvider:
        (existingData as unknown as { waterProviderId?: string | null }).waterProviderId ?? '',
      internetProvider:
        (existingData as unknown as { internetProviderId?: string | null }).internetProviderId ?? '',
      trashProvider:
        (existingData as unknown as { trashProviderId?: string | null }).trashProviderId ?? '',
      hoaProvider:
        (existingData as unknown as { hoaProviderId?: string | null }).hoaProviderId ?? '',
      utilities: [
        (existingData as unknown as { electricityProviderId?: string | null }).electricityProviderId ? 'Electricity' : '',
        (existingData as unknown as { gasProviderId?: string | null }).gasProviderId ? 'Gas' : '',
        (existingData as unknown as { waterProviderId?: string | null }).waterProviderId ? 'Water' : '',
        (existingData as unknown as { internetProviderId?: string | null }).internetProviderId ? 'Internet' : '',
        (existingData as unknown as { trashProviderId?: string | null }).trashProviderId ? 'Trash' : '',
        (existingData as unknown as { hoaProviderId?: string | null }).hoaProviderId ? 'HOA' : '',
      ].filter(Boolean),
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
  }, [isEditMode, propertyId, existingData]);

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

  // Returns what is missing / wrong on a step, or null when the step is fine.
  // Fills address, city, state, ZIP and coordinates from the phone's current position.
  const pickLocation = async () => {
    if (isLocating) return;
    setIsLocating(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        toast.error('Location permission needed', 'Allow location access to fill in the address from your current position.');
        return;
      }
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const { latitude, longitude } = position.coords;
      const places = await Location.reverseGeocodeAsync({ latitude, longitude });
      const place = places[0];
      setCoords({ lat: latitude, lng: longitude });
      if (place) {
        const street = [place.streetNumber, place.street ?? place.name].filter(Boolean).join(' ').trim();
        setForm((previous) => ({
          ...previous,
          address: street || previous.address,
          city: place.city ?? place.subregion ?? previous.city,
          state: place.region ?? previous.state,
          zip: (place.postalCode ?? '').replace(/\D/g, '').slice(0, 5) || previous.zip,
        }));
      }
      toast.success('Location set', 'We filled in the address from your current location. Please check it.');
    } catch {
      toast.error('Could not get your location', 'Turn on location services and try again, or type the address.');
    } finally {
      setIsLocating(false);
    }
  };
  const validateStep = (step: number): string | null => {
    const num = (v: string) => {
      const n = Number(String(v).replace(/,/g, '').trim());
      return Number.isFinite(n) ? n : NaN;
    };
    const activeOf = (type: string) =>
      (providerData?.items ?? []).filter((p) => p.type === type && p.status === 'active');
    switch (step) {
      case 1:
        if (form.title.trim().length < 3) return 'Enter the property name (at least 3 characters).';
        if (!form.availableFrom.trim()) return 'Choose the availability date.';
        if (!form.description.trim()) return 'Enter a description of the property.';
        return null;
      case 2:
        if (!form.address.trim()) return 'Enter the street address.';
        if (!form.city.trim()) return 'Enter the city.';
        if (!form.state.trim()) return 'Enter the state.';
        if (!/^\d{4,}$/.test(form.zip.trim())) return 'Enter a ZIP code with at least 4 digits.';
        return null;
      case 3: {
        if (!(num(form.price) > 0)) return 'Enter the monthly rent as a number greater than 0.';
        if (form.deposit.trim() === '' || !(num(form.deposit) >= 0))
          return 'Enter the security deposit as a number.';
        if (!(num(form.sqft) > 0)) return 'Enter the square feet as a number greater than 0.';
        const months = num(form.leaseDuration);
        if (!Number.isInteger(months) || months < 1 || months > 120)
          return 'Enter the lease duration in months as a whole number (for example 12).';
        if (!(num(form.baths) >= 1)) return 'Add at least 1 bathroom.';
        return null;
      }
      case 6: {
        const checks = [
          { utility: 'Electricity', type: 'electricity', value: form.electricityProvider },
          { utility: 'Gas', type: 'gas', value: form.gasProvider },
          { utility: 'Water', type: 'water', value: form.waterProvider },
          { utility: 'Internet', type: 'internet', value: form.internetProvider },
          { utility: 'Trash', type: 'trash', value: form.trashProvider },
          { utility: 'HOA', type: 'hoa', value: form.hoaProvider },
        ];
        for (const c of checks) {
          if (form.utilities.includes(c.utility) && activeOf(c.type).length > 0 && !c.value) {
            return 'Search and select the ' + c.type + ' provider from the suggestions.';
          }
        }
        return null;
      }
      case 7:
        if (form.images.length === 0) return 'Add at least one photo of the property.';
        return null;
      case 8:
        if (!isEditMode) {
          if (!form.documents.ownership) return 'Upload the ownership documents.';
          if (!form.documents.lease) return 'Upload a utility bill.';
          if (!form.documents.other) return 'Upload an address proof.';
        }
        return null;
      case 9:
        return validateStep(3);
      default:
        return null;
    }
  };
  const nextStep = () => {
    setError(null);
    if (currentStep < TOTAL_STEPS) {
      const problem = validateStep(currentStep);
      if (problem) {
        toast.error('Please complete this step', problem);
        return;
      }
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
          quality: 0.7,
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

    // Forget the property from the finished attempt, so the next "Add" creates
    // a new listing instead of editing the previous one.
    createdIdRef.current = null;
    uploadedUrisRef.current = new Set();
    uploadedDocsRef.current = new Set();
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Publish / Save
  // ─────────────────────────────────────────────────────────────────────────

  const toNumber = (value: string): number | undefined => {
    const cleaned = value.replace(/[^0-9.]/g, '');
    if (!cleaned) return undefined;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : undefined;
  };
  const toCents = (value: string): number | undefined => {
    const n = toNumber(value);
    return n === undefined ? undefined : Math.round(n * 100);
  };

  const buildPayload = (): SavePropertyPayload => {
    const date = parseFormDate(form.availableFrom) ?? availabilityDate;
    const payload: SavePropertyPayload = {
      title: form.title.trim() || makeTitle(form),
      description: form.description.trim() || undefined,
      propertyType: form.propertyType === 'townhouse' ? 'townhome' : form.propertyType,
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      zip: form.zip.trim(),
      baseRent: toCents(form.price),
      deposit: toCents(form.deposit),
      beds: toNumber(form.beds),
      baths: toNumber(form.baths),
      sqft: toNumber(form.sqft),
      leaseMonths: toNumber(form.leaseDuration),
      availableFrom: date ? date.toISOString().slice(0, 10) : undefined,
      amenities: form.amenities,
      militaryDiscountPct: form.militaryDiscount ? toNumber(form.militaryDiscountPercent) : undefined,
      electricityProviderId: form.utilities.includes('Electricity') ? form.electricityProvider || undefined : undefined,
      gasProviderId: form.utilities.includes('Gas') ? form.gasProvider || undefined : undefined,
      waterProviderId: form.utilities.includes('Water') ? form.waterProvider || undefined : undefined,
      internetProviderId: form.utilities.includes('Internet') ? form.internetProvider || undefined : undefined,
      trashProviderId: form.utilities.includes('Trash') ? form.trashProvider || undefined : undefined,
      hoaProviderId: form.utilities.includes('HOA') ? form.hoaProvider || undefined : undefined,
      lat: coords?.lat,
      lng: coords?.lng,
    };
    return payload;
  };

  const isLocalImage = (uri: string) => /^(file|content|ph|assets-library):/i.test(uri);

  /** Names of required details that are still empty (the server needs these even for a draft). */
  const missingDetails = (): string[] => {
    const missing: string[] = [];
    if (!form.address.trim()) missing.push('the street address');
    if (!form.city.trim()) missing.push('the city');
    if (!form.state.trim()) missing.push('the state');
    if (toNumber(form.price) === undefined) missing.push('the monthly rent');
    if (toNumber(form.beds) === undefined) missing.push('the number of bedrooms');
    if (toNumber(form.baths) === undefined) missing.push('the number of bathrooms');
    return missing;
  };

  // Remembers a property that was created but not finished, so pressing the
  // button again updates it instead of creating a duplicate.
  const createdIdRef = useRef<string | null>(null);

  // Photos already uploaded for that property, so a retry sends only the ones
  // that are still missing (no duplicates).
  const uploadedUrisRef = useRef<Set<string>>(new Set());
  const uploadedDocsRef = useRef<Set<string>>(new Set());

  const save = async (submitForReview: boolean): Promise<boolean> => {
    setError(null);
    const missing = missingDetails();
    if (missing.length > 0) {
      const message = `Please add ${missing.join(', ')} first.`;
      setError(message);
      toast.error('A few details are missing', message);
      return false;
    }
    try {
      const existingId = (isEditMode && propertyId ? propertyId : createdIdRef.current) ?? '';
      let id = existingId;
      if (existingId) {
        await updateProperty({ id: existingId, body: buildPayload() }).unwrap();
      } else {
        const created = await createProperty(buildPayload()).unwrap();
        id = created.id;
        createdIdRef.current = id;
      }
      // Photos: retry each one once, remember which made it, and never report
      // success (or submit for review) while a photo is still missing.
      const photoFailures: string[] = [];
      for (const uri of form.images.filter(isLocalImage)) {
        if (uploadedUrisRef.current.has(uri)) continue;
        let lastError: unknown = null;
        for (let attempt = 0; attempt < 2; attempt += 1) {
          try {
            await uploadImage({ id, uri }).unwrap();
            uploadedUrisRef.current.add(uri);
            lastError = null;
            break;
          } catch (photoError) {
            lastError = photoError;
          }
        }
        if (lastError) {
          photoFailures.push(apiErrorMessage(lastError, 'A photo could not be uploaded.'));
        }
      }
      if (photoFailures.length > 0) {
        const count = photoFailures.length;
        const message = `${count} photo${count > 1 ? 's' : ''} could not be uploaded (${photoFailures[0]}) Tap again to retry.`;
        setError(message);
        toast.error('Photos not uploaded', message);
        return false;
      }
      // Property documents (ownership, utility bill, address proof).
      const docFailures: string[] = [];
      for (const [docType, picked] of Object.entries(form.documents)) {
        if (!picked) continue;
        const key = `${docType}:${picked.uri}`;
        if (uploadedDocsRef.current.has(key)) continue;
        try {
          await uploadDocument({
            id,
            uri: picked.uri,
            name: picked.name,
            label: PROPERTY_DOC_LABELS[docType] ?? 'Document',
          }).unwrap();
          uploadedDocsRef.current.add(key);
        } catch (docError) {
          docFailures.push(apiErrorMessage(docError, 'A document could not be uploaded.'));
        }
      }
      if (docFailures.length > 0) {
        const count = docFailures.length;
        const message = `${count} document${count > 1 ? 's' : ''} could not be uploaded (${docFailures[0]}) Tap again to retry.`;
        setError(message);
        toast.error('Documents not uploaded', message);
        return false;
      }
      if (submitForReview) await submitProperty(id).unwrap();
      return true;
    } catch (e) {
      const message = apiErrorMessage(e, 'Could not save the property. Please try again.');
      setError(message);
      toast.error('Could not save property', message);
      return false;
    }
  };

    const handlePublish = async () => {
    for (let step = 1; step < TOTAL_STEPS; step += 1) {
      const problem = validateStep(step);
      if (problem) {
        setCurrentStep(step);
        toast.error('Please complete this step', problem);
        return;
      }
    }
    // New listings (and drafts / rejected listings being published) go to admin review.
    if (isSubmitting) return;
    setIsSubmitting(true);
    let ok = false;
    try {
      ok = await save(publishesOnSave);
    } finally {
      setIsSubmitting(false);
    }
    if (!ok) return;
    if (!publishesOnSave) {
      toast.success('Property Updated', 'Your changes have been saved.');
      resetWizard();
      router.replace('/(landlord)/properties' as never);
      return;
    }
    toast.success('Property Submitted', 'Your property has been sent to admin for review.');
    resetWizard();
    router.replace('/(landlord)/properties' as never);
  };

  const handleSaveDraft = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    let ok = false;
    try {
      ok = await save(false);
    } finally {
      setIsSubmitting(false);
    }
    if (!ok) return;
    toast.success('Draft Saved', 'Your property has been saved as a draft.');
    resetWizard();
    router.replace('/(landlord)/properties' as never);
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
    isSubmitting,
    isLocating,
    pickLocation,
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