import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { MOCK_PARTNER_USER } from '../../home/constants/partnerData';

export interface EditPartnerProfileForm {
  fullName: string;
  rank: string;
  baseName: string;
  email: string;
  phone: string;
}

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();

  const [avatarUri, setAvatarUri] = useState<string>('');
  const [form, setForm] = useState<EditPartnerProfileForm>({
    fullName: MOCK_PARTNER_USER.name,
    rank: MOCK_PARTNER_USER.rank,
    baseName: MOCK_PARTNER_USER.baseName,
    email: MOCK_PARTNER_USER.email,
    phone: MOCK_PARTNER_USER.phone,
  });

  const updateField = useCallback(
    (field: keyof EditPartnerProfileForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleAvatarChange = useCallback(() => {
    toast.info('Photo picker coming soon');
  }, [toast]);

  const handleSave = useCallback(() => {
    if (!form.fullName.trim()) {
      toast.error('Name is required');
      return;
    }
    toast.success('Profile updated!');
    router.back();
  }, [form.fullName, toast, router]);

  return {
    form,
    avatarUri,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
