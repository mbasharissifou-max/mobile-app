import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';
import { useImagePicker } from '@/shared/hooks/useImagePicker';
import { useAuth } from '@/shared/context/AuthContext';
import { extractErrorMessage } from '@/shared/utils/apiError';
import {
  useGetMeQuery,
  useUploadAvatarMutation,
} from '../../../landlord/profile/services/landlordProfileApi';
import {
  useGetProfileDetailsQuery,
  useUpdateProfileDetailsMutation,
  type UpdateProfileArgs,
} from '../../../military/profile/services/profileApi';
import {
  useGetMyInstallationQuery,
  useUpdateMyInstallationMutation,
} from '../../installation/services/partnerInstallationApi';

export interface EditPartnerProfileForm {
  fullName: string;
  rank: string;
  baseName: string;
  email: string;
  phone: string;
}

export type EditProfileErrors = Partial<Record<'fullName' | 'rank' | 'baseName' | 'phone', string>>;

const EMPTY_FORM: EditPartnerProfileForm = { fullName: '', rank: '', baseName: '', email: '', phone: '' };

/** Edit the partner's own profile: name, rank, phone, photo and the base name. The email is fixed. */
export function useEditProfile() {
  const router = useRouter();
  const toast = useToast();
  const pickImage = useImagePicker();
  const { user, updateUser } = useAuth();

  const meQuery = useGetMeQuery();
  const detailsQuery = useGetProfileDetailsQuery();
  const installationQuery = useGetMyInstallationQuery();
  const me = meQuery.data;
  const details = detailsQuery.data;
  const installation = installationQuery.data;

  const [saveDetails] = useUpdateProfileDetailsMutation();
  const [saveInstallation] = useUpdateMyInstallationMutation();
  const [uploadAvatar] = useUploadAvatarMutation();

  const [form, setForm] = useState<EditPartnerProfileForm>({
    ...EMPTY_FORM,
    fullName: user?.name ?? '',
    email: user?.email ?? '',
  });
  const [errors, setErrors] = useState<EditProfileErrors>({});
  const [pickedUri, setPickedUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);

  // The values as last loaded/saved - Save sends only what changed, so a field
  // that has not loaded can never overwrite saved data with a blank.
  const initial = useRef<EditPartnerProfileForm | null>(null);

  // Fill the form once, after the account and details have loaded fresh. The
  // installation may legitimately be missing (not linked yet), so it only has
  // to have settled.
  useEffect(() => {
    if (initial.current || !me || !details) return;
    if (meQuery.isFetching || detailsQuery.isFetching || installationQuery.isLoading) return;
    const loaded: EditPartnerProfileForm = {
      fullName: me.name ?? '',
      rank: details.rank ?? me.partnerProfile?.rank ?? '',
      baseName: installation?.name ?? '',
      email: me.email ?? '',
      phone: me.phone ?? '',
    };
    initial.current = loaded;
    setForm(loaded);
    setReady(true);
  }, [me, details, installation, meQuery.isFetching, detailsQuery.isFetching, installationQuery.isLoading]);

  const loadFailed =
    !ready && !!(meQuery.isError || detailsQuery.isError) && !meQuery.isFetching && !detailsQuery.isFetching;
  const loading = !ready && !loadFailed;
  const canEditBase = !!installation;

  const reload = useCallback(() => {
    void meQuery.refetch();
    void detailsQuery.refetch();
    void installationQuery.refetch();
  }, [meQuery, detailsQuery, installationQuery]);

  const avatarUri = pickedUri ?? me?.avatarUrl ?? user?.avatarUrl ?? '';

  const updateField = useCallback((field: keyof EditPartnerProfileForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (field in prev ? { ...prev, [field]: undefined } : prev));
  }, []);

  const handleAvatarChange = useCallback(async () => {
    const uri = await pickImage({ aspect: [1, 1] });
    if (uri) setPickedUri(uri);
  }, [pickImage]);

  const handleSave = useCallback(async () => {
    if (saving || !ready || !initial.current) return;
    const before = initial.current;

    const found: EditProfileErrors = {};
    const name = form.fullName.trim();
    if (name.length < 2) found.fullName = 'Enter your full name (at least 2 characters).';
    if (form.rank.trim().length > 20) found.rank = 'Rank can be at most 20 characters.';
    if (form.phone.trim().length > 40) found.phone = 'Phone can be at most 40 characters.';
    const base = form.baseName.trim();
    if (canEditBase && base !== before.baseName.trim() && base.length < 2) {
      found.baseName = 'Enter the installation name.';
    }
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error('Check the highlighted fields');
      return;
    }

    const changes: UpdateProfileArgs = {};
    if (name !== before.fullName.trim()) changes.name = name;
    if (form.phone.trim() !== before.phone.trim()) changes.phone = form.phone.trim();
    if (form.rank.trim() !== before.rank.trim()) changes.rank = form.rank.trim();
    const hasDetailChanges = Object.keys(changes).length > 0;
    const baseChanged = canEditBase && base !== before.baseName.trim();

    if (!hasDetailChanges && !baseChanged && !pickedUri) {
      router.back();
      return;
    }

    setSaving(true);
    let stage: 'details' | 'base' | 'photo' = 'details';
    try {
      let saved: { name?: string; phone?: string | null } | undefined;
      if (hasDetailChanges) {
        saved = await saveDetails(changes).unwrap();
        initial.current = {
          ...initial.current,
          fullName: name,
          phone: form.phone.trim(),
          rank: form.rank.trim(),
        };
      }
      if (baseChanged) {
        stage = 'base';
        await saveInstallation({ name: base }).unwrap();
        initial.current = { ...initial.current, baseName: base };
      }
      let avatarUrl: string | undefined;
      if (pickedUri) {
        stage = 'photo';
        avatarUrl = (await uploadAvatar({ uri: pickedUri }).unwrap()).avatarUrl;
        setPickedUri(null);
      }

      // Keep the signed-in user (used across the app) in step with the server.
      if (user) {
        await updateUser({
          ...user,
          name: saved?.name ?? user.name,
          phone: saved?.phone ?? user.phone,
          ...(avatarUrl ? { avatarUrl } : {}),
        });
      }
      // The account query is shared with Home / Profile; refresh it now.
      await meQuery.refetch();
      toast.success('Profile updated!');
      router.back();
    } catch (e) {
      toast.error(
        stage === 'photo'
          ? 'Saved, but the photo could not be uploaded'
          : stage === 'base'
            ? 'Saved, but the installation name could not be changed'
            : 'Could not save your profile',
        extractErrorMessage(e, 'Please try again.'),
      );
      // Show what did get saved.
      void meQuery.refetch();
    } finally {
      setSaving(false);
    }
  }, [saving, ready, form, canEditBase, pickedUri, saveDetails, saveInstallation, uploadAvatar, user, updateUser, meQuery, toast, router]);

  return {
    form,
    errors,
    avatarUri,
    saving,
    loading,
    loadFailed,
    canEditBase,
    reload,
    updateField,
    handleAvatarChange,
    handleSave,
  };
}
