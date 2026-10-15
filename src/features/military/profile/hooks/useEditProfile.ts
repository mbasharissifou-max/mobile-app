import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import type { EditProfileForm } from '../types/profile.types';
import { useToast } from '@/shared/hooks/useToast';
import { useImagePicker } from '@/shared/hooks/useImagePicker';
import { useAuth } from '@/shared/context/AuthContext';
import { apiErrorMessage } from '@/store/apiError';
import {
  useGetAccountQuery,
  useGetProfileDetailsQuery,
  useUpdateProfileDetailsMutation,
  useUploadAvatarMutation,
  type ApiProfileDetails,
  type UpdateProfileArgs,
} from '../services/profileApi';

/** Fields sent to PATCH /users/me/details (everything except the read-only email). */
const SAVEABLE_FIELDS = [
  'phone',
  'dutyStation',
  'branch',
  'rank',
  'bio',
  'emergencyName',
  'emergencyPhone',
  'emergencyRelation',
] as const;

const EMPTY_FORM: EditProfileForm = {
  fullName: '',
  email: '',
  phone: '',
  branch: '',
  rank: '',
  dutyStation: '',
  bio: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelation: '',
};

export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();
  const pickImage = useImagePicker();
  const { user, updateUser } = useAuth();

  // Both come from the server (never the cached sign-in user). RTK Query
  // re-fetches them whenever a save invalidates them, so the cache is current.
  const accountQuery = useGetAccountQuery();
  const detailsQuery = useGetProfileDetailsQuery();
  const account = accountQuery.data;
  const details = detailsQuery.data;

  const [saveDetails] = useUpdateProfileDetailsMutation();
  const [uploadAvatar] = useUploadAvatarMutation();

  const [form, setForm] = useState<EditProfileForm>({
    ...EMPTY_FORM,
    fullName: user?.name ?? '',
    email: user?.email ?? '',
  });
  // A photo chosen in this session (previewed locally, uploaded on Save).
  const [pickedUri, setPickedUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);

  // The values as last loaded/saved — Save only sends what actually changed, so
  // a field that hasn't loaded can never overwrite saved data with a blank.
  const initial = useRef<EditProfileForm | null>(null);

  // Fill the form once, after both requests have settled with fresh data
  // (without overwriting anything typed afterwards).
  useEffect(() => {
    if (initial.current || !account || !details) return;
    if (accountQuery.isFetching || detailsQuery.isFetching) return;
    const loaded: EditProfileForm = {
      fullName: account.name ?? '',
      email: account.email ?? '',
      phone: account.phone ?? '',
      dutyStation: account.dutyStation ?? '',
      branch: details.branch ?? '',
      rank: details.rank ?? '',
      bio: details.bio ?? '',
      emergencyName: details.emergencyName ?? '',
      emergencyPhone: details.emergencyPhone ?? '',
      emergencyRelation: details.emergencyRelation ?? '',
    };
    initial.current = loaded;
    setForm(loaded);
    setReady(true);
  }, [account, details, accountQuery.isFetching, detailsQuery.isFetching]);

  const loadFailed = !ready && !!(accountQuery.isError || detailsQuery.isError) &&
    !accountQuery.isFetching && !detailsQuery.isFetching;
  const loading = !ready && !loadFailed;

  const reload = useCallback(() => {
    void accountQuery.refetch();
    void detailsQuery.refetch();
  }, [accountQuery, detailsQuery]);

  const avatarUri = pickedUri ?? account?.avatarUrl ?? user?.avatarUrl ?? '';

  const updateField = useCallback(
    (field: keyof EditProfileForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleAvatarChange = useCallback(async () => {
    const uri = await pickImage({ aspect: [1, 1] });
    if (uri) setPickedUri(uri);
  }, [pickImage]);

  const handleSave = useCallback(async () => {
    if (saving || !ready || !initial.current) return;
    const before = initial.current;

    const name = form.fullName.trim();
    if (name.length < 2) {
      toast.error('Please enter your full name');
      return;
    }

    // Only the fields that changed.
    const changes: UpdateProfileArgs = {};
    if (name !== before.fullName.trim()) changes.name = name;
    for (const key of SAVEABLE_FIELDS) {
      const value = form[key].trim();
      if (value !== before[key].trim()) changes[key] = value;
    }
    const hasChanges = Object.keys(changes).length > 0;

    if (!hasChanges && !pickedUri) {
      router.back();
      return;
    }

    setSaving(true);
    let stage: 'details' | 'photo' = 'details';
    try {
      let saved: ApiProfileDetails | undefined;
      if (hasChanges) {
        saved = await saveDetails(changes).unwrap();
        // Remember what is now on the server so a retry doesn't resend it.
        initial.current = {
          ...form,
          fullName: name,
          phone: form.phone.trim(),
          dutyStation: form.dutyStation.trim(),
        };
        if (user) {
          await updateUser({
            ...user,
            name: saved?.name ?? user.name,
            phone: saved?.phone ?? user.phone,
            dutyStation: saved?.dutyStation ?? user.dutyStation,
          });
        }
      }

      if (pickedUri) {
        stage = 'photo';
        const uploaded = await uploadAvatar({ uri: pickedUri }).unwrap();
        if (user) {
          await updateUser({
            ...user,
            name: saved?.name ?? user.name,
            phone: saved?.phone ?? user.phone,
            dutyStation: saved?.dutyStation ?? user.dutyStation,
            avatarUrl: uploaded.avatarUrl,
          });
        }
      }

      toast.success('Profile updated!');
      router.back();
    } catch (e) {
      toast.error(
        stage === 'photo' ? 'Saved, but the photo could not be uploaded' : 'Could not save your profile',
        apiErrorMessage(e, 'Please try again.'),
      );
    } finally {
      setSaving(false);
    }
  }, [saving, ready, form, pickedUri, saveDetails, uploadAvatar, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    saving,
    loading,
    loadFailed,
    reload,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
