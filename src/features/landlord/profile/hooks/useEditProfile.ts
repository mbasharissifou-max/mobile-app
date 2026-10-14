import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { useImagePicker } from '@/shared/hooks/useImagePicker';
import { useAuth } from '@/shared/context/AuthContext';
import { apiErrorMessage } from '@/store/apiError';
import {
  useGetMeQuery,
  useUpdateLandlordProfileMutation,
  useUpdateOwnNameMutation,
  useUploadAvatarMutation,
} from '../services/landlordProfileApi';

export interface EditLandlordProfileForm {
  name: string;
  companyName: string;
  /** Shown read-only — the sign-in email can't be changed here. */
  email: string;
}

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();
  const pickImage = useImagePicker();
  const { user, updateUser } = useAuth();
  const { data: me } = useGetMeQuery();
  const [saveBusiness] = useUpdateLandlordProfileMutation();
  const [saveName] = useUpdateOwnNameMutation();
  const [uploadAvatar] = useUploadAvatarMutation();

  // A photo chosen in this session (previewed locally, uploaded on Save).
  const [pickedUri, setPickedUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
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

  const avatarUri = pickedUri ?? me?.avatarUrl ?? user?.avatarUrl ?? '';

  const updateField = useCallback(
    (field: Exclude<keyof EditLandlordProfileForm, 'email'>, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleAvatarChange = useCallback(async () => {
    const uri = await pickImage({ aspect: [1, 1] });
    if (uri) setPickedUri(uri);
  }, [pickImage]);

  const handleSave = useCallback(async () => {
    if (saving) return;
    const name = form.name.trim();
    const companyName = form.companyName.trim();
    if (name.length < 2) {
      toast.error('Please enter your full name');
      return;
    }
    if (!companyName) {
      toast.error('Company name is required');
      return;
    }
    setSaving(true);
    try {
      await saveBusiness({ companyName }).unwrap();
      await saveName({ name }).unwrap();

      let avatarUrl = user?.avatarUrl;
      if (pickedUri) {
        const uploaded = await uploadAvatar({ uri: pickedUri }).unwrap();
        avatarUrl = uploaded.avatarUrl;
      }
      if (user) await updateUser({ ...user, name, avatarUrl });

      toast.success('Profile updated!');
      router.back();
    } catch (e) {
      toast.error('Could not save your profile', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setSaving(false);
    }
  }, [form, pickedUri, saving, saveBusiness, saveName, uploadAvatar, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    saving,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
