import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import type { EditProfileForm } from '../types/profile.types';
import { useToast } from '@/shared/hooks/useToast';
import { useImagePicker } from '@/shared/hooks/useImagePicker';
import { useAuth } from '@/shared/context/AuthContext';
import { apiErrorMessage } from '@/store/apiError';
import type { PlaceSuggestion } from '@/services/googlePlaces';
import { useGetInstallationQuery, type ApiInstallation } from '../../destination/installationsApi';
import {
  useGetAccountQuery,
  useGetProfileDetailsQuery,
  useUpdateProfileDetailsMutation,
  useUpdateMilitaryProfileMutation,
  type UpdateMilitaryProfileArgs,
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

/** Move & destination — saved through PATCH /users/me/military-profile. */
export interface MoveForm {
  /** ISO date, YYYY-MM-DD */
  movingDate: string;
  destinationCity: string;
  destinationLat: number | null;
  destinationLng: number | null;
  destinationInstallationId: string | null;
  destinationZip: string;
  currentCity: string;
  currentLat: number | null;
  currentLng: number | null;
  currentInstallationId: string | null;
}

const EMPTY_MOVE: MoveForm = {
  movingDate: '',
  destinationCity: '',
  destinationLat: null,
  destinationLng: null,
  destinationInstallationId: null,
  destinationZip: '',
  currentCity: '',
  currentLat: null,
  currentLng: null,
  currentInstallationId: null,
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
  const [saveMilitary] = useUpdateMilitaryProfileMutation();
  const [uploadAvatar] = useUploadAvatarMutation();

  const [form, setForm] = useState<EditProfileForm>({
    ...EMPTY_FORM,
    fullName: user?.name ?? '',
    email: user?.email ?? '',
  });
  const [move, setMove] = useState<MoveForm>(EMPTY_MOVE);
  const moveInitial = useRef<MoveForm>(EMPTY_MOVE);
  const [showMoveDatePicker, setShowMoveDatePicker] = useState(false);
  // Names of installations picked in this session (the saved ones are fetched).
  const [pickedNames, setPickedNames] = useState<Record<string, string>>({});
  const hasMilitaryProfile = !!account?.militaryProfile;
  const destInstQuery = useGetInstallationQuery(move.destinationInstallationId ?? '', {
    skip: !move.destinationInstallationId,
  });
  const currInstQuery = useGetInstallationQuery(move.currentInstallationId ?? '', {
    skip: !move.currentInstallationId,
  });
  const destinationInstallationName = move.destinationInstallationId
    ? (pickedNames[move.destinationInstallationId] ?? destInstQuery.data?.name ?? '')
    : '';
  const currentInstallationName = move.currentInstallationId
    ? (pickedNames[move.currentInstallationId] ?? currInstQuery.data?.name ?? '')
    : '';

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
    const mp = account.militaryProfile;
    if (mp) {
      const loadedMove: MoveForm = {
        movingDate: (mp.movingDate ?? '').slice(0, 10),
        destinationCity: mp.destinationCity ?? '',
        destinationLat: mp.destinationLatitude != null ? Number(mp.destinationLatitude) : null,
        destinationLng: mp.destinationLongitude != null ? Number(mp.destinationLongitude) : null,
        destinationInstallationId: mp.destinationInstallationId ?? null,
        destinationZip: mp.destinationZip ?? '',
        currentCity: mp.currentCity ?? '',
        currentLat: mp.currentLatitude != null ? Number(mp.currentLatitude) : null,
        currentLng: mp.currentLongitude != null ? Number(mp.currentLongitude) : null,
        currentInstallationId: mp.currentInstallationId ?? null,
      };
      moveInitial.current = loadedMove;
      setMove(loadedMove);
    }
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

  const updateMove = useCallback((patch: Partial<MoveForm>) => {
    setMove((prev) => ({ ...prev, ...patch }));
  }, []);

  const selectDestinationPlace = useCallback((p: PlaceSuggestion) => {
    setMove((prev) => ({ ...prev, destinationCity: p.description, destinationLat: p.lat, destinationLng: p.lng }));
  }, []);
  const selectCurrentPlace = useCallback((p: PlaceSuggestion) => {
    setMove((prev) => ({ ...prev, currentCity: p.description, currentLat: p.lat, currentLng: p.lng }));
  }, []);
  // Typing without picking a suggestion invalidates the coordinates, so the
  // saved text and coordinates can never disagree.
  const typeDestination = useCallback((text: string) => {
    setMove((prev) => ({ ...prev, destinationCity: text, destinationLat: null, destinationLng: null }));
  }, []);
  const typeCurrent = useCallback((text: string) => {
    setMove((prev) => ({ ...prev, currentCity: text, currentLat: null, currentLng: null }));
  }, []);

  const pickInstallation = useCallback((which: 'destination' | 'current', inst: ApiInstallation | null) => {
    if (inst) setPickedNames((prev) => ({ ...prev, [inst.id]: inst.name }));
    setMove((prev) =>
      which === 'destination'
        ? { ...prev, destinationInstallationId: inst?.id ?? null }
        : { ...prev, currentInstallationId: inst?.id ?? null },
    );
  }, []);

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

    // Move & destination: only what changed.
    const mb = moveInitial.current;
    const militaryChanges: UpdateMilitaryProfileArgs = {};
    if (hasMilitaryProfile) {
      if (move.movingDate && move.movingDate !== mb.movingDate) militaryChanges.movingDate = move.movingDate;
      if (move.destinationCity.trim() !== mb.destinationCity.trim()) {
        if (!move.destinationCity.trim() || move.destinationLat == null || move.destinationLng == null) {
          toast.error('Pick your destination city from the suggestions list');
          return;
        }
        militaryChanges.destinationCity = move.destinationCity.trim();
        militaryChanges.destinationLatitude = move.destinationLat;
        militaryChanges.destinationLongitude = move.destinationLng;
      }
      if (move.currentCity.trim() !== mb.currentCity.trim()) {
        if (!move.currentCity.trim() || move.currentLat == null || move.currentLng == null) {
          toast.error('Pick your current location from the suggestions list');
          return;
        }
        militaryChanges.currentCity = move.currentCity.trim();
        militaryChanges.currentLatitude = move.currentLat;
        militaryChanges.currentLongitude = move.currentLng;
      }
      if (move.destinationInstallationId !== mb.destinationInstallationId) {
        militaryChanges.destinationInstallationId = move.destinationInstallationId;
      }
      if (move.currentInstallationId !== mb.currentInstallationId) {
        militaryChanges.currentInstallationId = move.currentInstallationId;
      }
      const zip = move.destinationZip.trim();
      if (zip !== mb.destinationZip.trim()) {
        if (zip && !/^\d{5}(-\d{4})?$/.test(zip)) {
          toast.error('Enter a valid 5-digit ZIP code');
          return;
        }
        militaryChanges.destinationZip = zip || null;
      }
    }
    const hasMilitaryChanges = Object.keys(militaryChanges).length > 0;

    if (!hasChanges && !hasMilitaryChanges && !pickedUri) {
      router.back();
      return;
    }

    setSaving(true);
    let stage: 'details' | 'move' | 'photo' = 'details';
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

      if (hasMilitaryChanges) {
        stage = 'move';
        await saveMilitary(militaryChanges).unwrap();
        moveInitial.current = { ...move };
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
        stage === 'photo'
          ? 'Saved, but the photo could not be uploaded'
          : stage === 'move'
            ? 'Your profile was saved, but the move details were not'
            : 'Could not save your profile',
        apiErrorMessage(e, 'Please try again.'),
      );
    } finally {
      setSaving(false);
    }
  }, [saving, ready, form, move, hasMilitaryProfile, pickedUri, saveDetails, saveMilitary, uploadAvatar, user, updateUser, toast, router]);

  return {
    form,
    avatarUri,
    saving,
    loading,
    loadFailed,
    reload,
    updateField,
    move,
    hasMilitaryProfile,
    updateMove,
    typeDestination,
    typeCurrent,
    selectDestinationPlace,
    selectCurrentPlace,
    pickInstallation,
    destinationInstallationName,
    currentInstallationName,
    showMoveDatePicker,
    setShowMoveDatePicker,
    handleAvatarChange,
    handleSave,
  };
}
