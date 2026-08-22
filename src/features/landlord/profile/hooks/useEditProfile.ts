import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { MOCK_LANDLORD_USER } from '../../home/constants/landlordData';

export interface EditLandlordProfileForm {
  name: string;
  companyName: string;
  email: string;
}

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();

  const [avatarUri, setAvatarUri] = useState<string>('');
  const [form, setForm] = useState<EditLandlordProfileForm>({
    name: MOCK_LANDLORD_USER.name ?? '',
    companyName: MOCK_LANDLORD_USER.companyName ?? '',
    email: MOCK_LANDLORD_USER.email ?? '',
  });

  const updateField = useCallback(
    (field: keyof EditLandlordProfileForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleAvatarChange = useCallback(() => {
    toast.info('Photo picker coming soon');
  }, [toast]);

  const handleSave = useCallback(() => {
    if (!form.companyName.trim()) {
      toast.error('Company name is required');
      return;
    }
    toast.success('Profile updated!');
    router.back();
  }, [form.companyName, toast, router]);

  return {
    form,
    avatarUri,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
