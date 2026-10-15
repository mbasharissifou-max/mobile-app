import { useCallback, useMemo, useState } from 'react';
import { DEFAULT_COVER_IMAGE } from '../constants/businessProfileData';
import type { BusinessEditForm, BusinessProfileData } from '../types/business-profile.types';
import {
  useGetMeQuery,
  useUpdateLandlordProfileMutation,
  useUpdateOwnNameMutation,
  useUploadAvatarMutation,
  useUploadCoverMutation,
} from '../services/landlordProfileApi';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';
import { useAuth } from '@/shared/context/AuthContext';
import { useToast } from '@/shared/hooks/useToast';
import { useImagePicker } from '@/shared/hooks/useImagePicker';
import { apiErrorMessage } from '@/store/apiError';

const EMPTY_FORM: BusinessEditForm = {
  companyName: '',
  phone: '',
  website: '',
  address: '',
  licenseNumber: '',
  yearsExperience: '',
  about: '',
};

export function useBusinessProfile() {
  const toast = useToast();
  const pickImage = useImagePicker();
  const { user, updateUser } = useAuth();

  const meQuery = useGetMeQuery(undefined, { refetchOnMountOrArgChange: true });
  const propsQuery = useListMyPropertiesQuery(undefined, { refetchOnMountOrArgChange: true });
  const me = meQuery.data;
  const props = propsQuery.data;

  const [saveProfile] = useUpdateLandlordProfileMutation();
  const [saveContact] = useUpdateOwnNameMutation();
  const [uploadAvatar] = useUploadAvatarMutation();
  const [uploadCover] = useUploadCoverMutation();

  const [uploading, setUploading] = useState<'avatar' | 'cover' | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<BusinessEditForm>(EMPTY_FORM);

  const business = useMemo<BusinessProfileData>(() => {
    const lp = me?.landlordProfile;
    const rating = Number(lp?.rating) || 0;
    const reviewCount = lp?.reviewCount ?? 0;
    return {
      coverImage: lp?.coverImageUrl || DEFAULT_COVER_IMAGE,
      profileImage: me?.avatarUrl ?? '',
      companyName: lp?.companyName || me?.name || '',
      isVerified: Boolean(me?.idVerified),
      rating,
      reviewCount,
      stats: {
        properties: props?.total ?? 0,
        completedRentals: (props?.items ?? []).filter((p) => p.listingStatus === 'occupied').length,
        reviews: reviewCount,
        rating,
      },
      information: {
        email: me?.email || '—',
        phone: me?.phone || '—',
        website: lp?.website || '—',
        address: lp?.address || '—',
        licenseNumber: lp?.licenseNumber || '—',
        experience: lp?.yearsExperience || '—',
      },
      about: lp?.about || 'No business description added yet.',
    };
  }, [me, props]);

  const refetch = useCallback(
    () => Promise.all([meQuery.refetch(), propsQuery.refetch()]),
    [meQuery, propsQuery],
  );

  /* ── Photos (uploaded as soon as they're picked) ── */

  const changeAvatar = useCallback(async () => {
    const uri = await pickImage({ aspect: [1, 1] });
    if (!uri) return;
    setUploading('avatar');
    try {
      const res = await uploadAvatar({ uri }).unwrap();
      if (user) await updateUser({ ...user, avatarUrl: res.avatarUrl });
      toast.success('Profile photo updated');
    } catch (e) {
      toast.error('Could not update your photo', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setUploading(null);
    }
  }, [pickImage, uploadAvatar, user, updateUser, toast]);

  const changeCover = useCallback(async () => {
    const uri = await pickImage({ aspect: [16, 9] });
    if (!uri) return;
    setUploading('cover');
    try {
      await uploadCover({ uri }).unwrap();
      toast.success('Cover photo updated');
    } catch (e) {
      toast.error('Could not update your cover', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setUploading(null);
    }
  }, [pickImage, uploadCover, toast]);

  /* ── Business information editing ── */

  const startEditing = useCallback(() => {
    const lp = me?.landlordProfile;
    setForm({
      companyName: lp?.companyName ?? '',
      phone: me?.phone ?? '',
      website: lp?.website ?? '',
      address: lp?.address ?? '',
      licenseNumber: lp?.licenseNumber ?? '',
      yearsExperience: lp?.yearsExperience ?? '',
      about: lp?.about ?? '',
    });
    setEditing(true);
  }, [me]);

  const cancelEditing = useCallback(() => setEditing(false), []);

  const setField = useCallback((field: keyof BusinessEditForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const saveEdits = useCallback(async () => {
    if (saving || !me) return;
    const companyName = form.companyName.trim();
    if (!companyName) {
      toast.error('Company name is required');
      return;
    }
    setSaving(true);
    try {
      await saveProfile({
        companyName,
        website: form.website.trim(),
        address: form.address.trim(),
        licenseNumber: form.licenseNumber.trim(),
        yearsExperience: form.yearsExperience.trim(),
        about: form.about.trim(),
      }).unwrap();
      // Phone lives on the account; the endpoint also wants the (unchanged) name.
      if (form.phone.trim() !== (me.phone ?? '')) {
        await saveContact({ name: me.name, phone: form.phone.trim() }).unwrap();
        if (user) await updateUser({ ...user, phone: form.phone.trim() });
      }
      toast.success('Business information updated');
      setEditing(false);
    } catch (e) {
      toast.error('Could not save changes', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setSaving(false);
    }
  }, [saving, me, form, saveProfile, saveContact, user, updateUser, toast]);

  return {
    business,
    loading: meQuery.isLoading,
    refetch,
    uploading,
    changeAvatar,
    changeCover,
    editing,
    saving,
    form,
    setField,
    startEditing,
    cancelEditing,
    saveEdits,
  };
}
