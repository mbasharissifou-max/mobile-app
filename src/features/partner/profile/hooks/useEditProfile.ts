import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { useAuth } from '@/shared/context/AuthContext';
import { useUpdateProfileDetailsMutation } from '../../../military/profile/services/profileApi';
import { useUpdateMyInstallationMutation } from '../../installation/services/partnerInstallationApi';
import { usePartnerOverview } from '../../home/hooks/usePartnerOverview';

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
  const { user, updateUser } = useAuth();
  const overview = usePartnerOverview();
  const [saveDetails] = useUpdateProfileDetailsMutation();
  const [saveInstallation] = useUpdateMyInstallationMutation();

  const [avatarUri] = useState<string>(user?.avatarUrl ?? '');
  const [form, setForm] = useState<EditPartnerProfileForm>({
    fullName: user?.name ?? '',
    rank: '',
    baseName: '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });

  const filled = useRef(false);
  useEffect(() => {
    if (filled.current || !overview.name) return;
    filled.current = true;
    setForm({
      fullName: overview.name,
      rank: overview.rank,
      baseName: overview.baseName,
      email: overview.email,
      phone: overview.phone,
    });
  }, [overview]);

  const updateField = useCallback((field: keyof EditPartnerProfileForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleAvatarChange = useCallback(() => {
    toast.info('Photo picker coming soon');
  }, [toast]);

  const handleSave = useCallback(async () => {
    if (!form.fullName.trim()) {
      toast.error('Name is required');
      return;
    }
    try {
      await saveDetails({
        name: form.fullName.trim(),
        phone: form.phone.trim(),
        rank: form.rank.trim(),
      }).unwrap();
      if (form.baseName.trim() && form.baseName.trim() !== overview.baseName) {
        await saveInstallation({ name: form.baseName.trim() }).unwrap();
      }
      if (user) await updateUser({ ...user, name: form.fullName.trim(), phone: form.phone.trim() });
      toast.success('Profile updated!');
      router.back();
    } catch {
      toast.error('Could not save your profile', 'Please try again.');
    }
  }, [form, saveDetails, saveInstallation, overview.baseName, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
