import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import type { EditProfileForm } from '../types/profile.types';
import { useToast } from '@/shared/hooks/useToast';

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();

  const [avatarUri, setAvatarUri] = useState<string>('');
  const [form, setForm] = useState<EditProfileForm>({
    fullName: 'Bashar Al-Rashidi',
    email: 'bashar@example.com',
    phone: '+1 (210) 555-0199',
    branch: 'Army',
    rank: 'E-5',
    dutyStation: 'Fort Sam Houston',
    bio: 'Military spouse looking for family-friendly housing near base.',
    emergencyName: 'Fatima Al-Rashidi',
    emergencyPhone: '+1 (210) 555-0188',
    emergencyRelation: 'Spouse',
  });

  const updateField = useCallback(
    (field: keyof EditProfileForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleAvatarChange = useCallback(() => {
    // Placeholder — would use expo-image-picker in real app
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