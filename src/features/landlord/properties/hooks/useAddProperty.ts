import { useState } from 'react';
import { useRouter } from 'expo-router';
import { AddPropertyForm } from '../types/property.types';

const STEP_TITLES = [
  'Property Info',
  'Location',
  'Pricing',
  'Amenities',
  'Utilities',
  'Providers',
  'Photos',
  'Documents',
  'Military Discount',
  'Review & Publish',
];

export function useAddProperty() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState<string | null>(null); // Added error state
  const [form, setForm] = useState<AddPropertyForm>({
    title: '',
    description: '',
    propertyType: 'house',
    address: '',
    city: '',
    state: '',
    zip: '',
    price: '',
    deposit: '',
    sqft: '',
    leaseDuration: '',
    availableFrom: '',
    amenities: [],
    utilities: [],
    electricityProvider: '',
    gasProvider: '',
    internetProvider: '',
    images: [],
    militaryDiscount: false,
    militaryDiscountPercent: '',
  });

  const stepProgress = currentStep / 10;
  const stepTitle = STEP_TITLES[currentStep - 1] || '';

  const nextStep = () => {
    if (currentStep < 10) {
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
      router.back();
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

  const handlePublish = () => {
    if (!form.title || !form.address) {
      setError("Property Title and Street Address are required to publish.");
      return;
    }
    setError(null);
    router.replace('/(landlord)/properties' as any);
  };

  const handleSaveDraft = () => {
    router.back();
  };

  return {
    currentStep,
    form,
    stepProgress,
    stepTitle,
    error, // Returned error
    nextStep,
    prevStep,
    updateForm,
    toggleAmenity,
    toggleUtility,
    handlePublish,
    handleSaveDraft,
    loading: false,
  };
}