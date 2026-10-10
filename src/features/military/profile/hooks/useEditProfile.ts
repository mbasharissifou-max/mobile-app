import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import type { EditProfileForm } from '../types/profile.types';
import { useToast } from '@/shared/hooks/useToast';
import { useAuth } from '@/shared/context/AuthContext';
import { useGetProfileDetailsQuery, useUpdateProfileDetailsMutation } from '../services/profileApi';

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();
  const { user, updateUser } = useAuth();
  const { data: details } = useGetProfileDetailsQuery();
  const [saveDetails] = useUpdateProfileDetailsMutation();

  const [avatarUri] = useState<string>(user?.avatarUrl ?? '');
  const [form, setForm] = useState<EditProfileForm>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    branch: '',
    rank: '',
    dutyStation: user?.dutyStation ?? '',
    bio: '',
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelation: '',
  });

  // Fill in the saved details once they arrive (without overwriting typing).
  const filled = useRef(false);
  useEffect(() => {
    if (!details || filled.current) return;
    filled.current = true;
    setForm((prev) => ({
      ...prev,
      branch: details.branch ?? prev.branch,
      rank: details.rank ?? prev.rank,
      bio: details.bio ?? prev.bio,
      emergencyName: details.emergencyName ?? prev.emergencyName,
      emergencyPhone: details.emergencyPhone ?? prev.emergencyPhone,
      emergencyRelation: details.emergencyRelation ?? prev.emergencyRelation,
    }));
  }, [details]);

  const updateField = useCallback(
    (field: keyof EditProfileForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleAvatarChange = useCallback(() => {
    // Placeholder — would use expo-image-picker in real app
    toast.info('Photo picker coming soon');
  }, [toast]);

  const handleSave = useCallback(async () => {
    if (!form.fullName.trim()) {
      toast.error('Name is required');
      return;
    }
    try {
      const saved = await saveDetails({
        name: form.fullName.trim(),
        phone: form.phone.trim(),
        dutyStation: form.dutyStation.trim(),
        branch: form.branch,
        rank: form.rank,
        bio: form.bio,
        emergencyName: form.emergencyName,
        emergencyPhone: form.emergencyPhone,
        emergencyRelation: form.emergencyRelation,
      }).unwrap();
      if (user) {
        await updateUser({
          ...user,
          name: saved.name ?? user.name,
          phone: saved.phone ?? user.phone,
          dutyStation: saved.dutyStation ?? user.dutyStation,
        });
      }
      toast.success('Profile updated!');
      router.back();
    } catch {
      toast.error('Could not save your profile', 'Please try again.');
    }
  }, [form, saveDetails, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
