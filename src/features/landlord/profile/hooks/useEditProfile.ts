import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useGetMeQuery,
  useUpdateLandlordProfileMutation,
  useUpdateOwnNameMutation,
} from '../services/landlordProfileApi';

export interface EditLandlordProfileForm {
  name: string;
  companyName: string;
  email: string;
}

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();
  const { user, updateUser } = useAuth();
  const { data: me } = useGetMeQuery();
  const [saveBusiness] = useUpdateLandlordProfileMutation();
  const [saveName] = useUpdateOwnNameMutation();

  const [avatarUri] = useState<string>(user?.avatarUrl ?? '');
  const [form, setForm] = useState<EditLandlordProfileForm>({
    name: user?.name ?? '',
    companyName: '',
    email: user?.email ?? '',
  });

  const filled = useRef(false);
  useEffect(() => {
    if (!me || filled.current) return;
    filled.current = true;
    setForm({
      name: me.name,
      companyName: me.landlordProfile?.companyName ?? '',
      email: me.email,
    });
  }, [me]);

  const updateField = useCallback((field: keyof EditLandlordProfileForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleAvatarChange = useCallback(() => {
    toast.info('Photo picker coming soon');
  }, [toast]);

  const handleSave = useCallback(async () => {
    if (!form.companyName.trim()) {
      toast.error('Company name is required');
      return;
    }
    try {
      await saveBusiness({ companyName: form.companyName.trim() }).unwrap();
      if (form.name.trim()) {
        await saveName({ name: form.name.trim() }).unwrap();
        if (user) await updateUser({ ...user, name: form.name.trim() });
      }
      toast.success('Profile updated!');
      router.back();
    } catch {
      toast.error('Could not save your profile', 'Please try again.');
    }
  }, [form, saveBusiness, saveName, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
