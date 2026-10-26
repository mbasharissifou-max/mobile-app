// src/features/auth/hooks/usePartnerSetup.ts
import { useState } from 'react';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { usePartnerSelfSetupMutation, useLazyGetMeQuery } from '../services/authApi';
import { reverseGeocode, PlaceSuggestion } from '../../../services/googlePlaces';
import { formatTime } from '../components/TimePickerInput';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const usePartnerSetup = () => {
  const [installationName, setInstallationName] = useState('');
  const [address, setAddress] = useState('');
  const [addressCoords, setAddressCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLocation, setGpsLocation] = useState('');
  const [branch, setBranch] = useState('');

  const [hoursFromDate, setHoursFromDate] = useState<Date | null>(null);
  const [hoursToDate, setHoursToDate] = useState<Date | null>(null);

  const [emergencyNumber, setEmergencyNumber] = useState('');
  const [housingPhone, setHousingPhone] = useState('');
  const [housingBuilding, setHousingBuilding] = useState('');
  const [transportPhone, setTransportPhone] = useState('');
  const [transportBuilding, setTransportBuilding] = useState('');
  const [familyPhone, setFamilyPhone] = useState('');
  const [familyBuilding, setFamilyBuilding] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const [partnerSelfSetup, { isLoading: isSubmitting }] = usePartnerSelfSetupMutation();
  const [triggerGetMe] = useLazyGetMeQuery();
  const { updateUser, logout } = useAuth();

  const handleSelectAddress = (suggestion: PlaceSuggestion) => {
    setAddress(suggestion.description);
    setAddressCoords({ lat: suggestion.lat, lng: suggestion.lng });
    setGpsLocation(`${suggestion.lat.toFixed(6)}, ${suggestion.lng.toFixed(6)}`);
  };

  const handleChangeAddress = (text: string) => {
    setAddress(text);
    setAddressCoords(null);
    setGpsLocation('');
  };

  const handleUseCurrentLocation = async () => {
    setIsLocating(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        toastError('Permission Needed', 'Enable location access to use this.');
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = position.coords;
      setAddressCoords({ lat: latitude, lng: longitude });
      setGpsLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);

      const resolvedAddress = await reverseGeocode(latitude, longitude);
      setAddress(resolvedAddress);
      toastSuccess('Location Found', 'We filled in your address and GPS location.');
    } catch {
      toastError('Location Error', "Couldn't find your current location. Try entering the address manually.");
    } finally {
      setIsLocating(false);
    }
  };

  const handleSubmit = async () => {
    if (!installationName || !address || !branch) {
      toastError('Missing Info', 'Please fill in the required fields.');
      return;
    }
    if (!addressCoords) {
      toastError('Missing Info', 'Please pick your address from the suggestions list, or use the location icon.');
      return;
    }

    try {
      await partnerSelfSetup({
        installationName,
        address,
        gpsLocation,
        branch,
        hoursFrom: hoursFromDate ? formatTime(hoursFromDate) : undefined,
        hoursTo: hoursToDate ? formatTime(hoursToDate) : undefined,
        emergencyNumber: emergencyNumber || undefined,
        housingPhone: housingPhone || undefined,
        housingBuilding: housingBuilding || undefined,
        transportPhone: transportPhone || undefined,
        transportBuilding: transportBuilding || undefined,
        familyPhone: familyPhone || undefined,
        familyBuilding: familyBuilding || undefined,
        website: website || undefined,
        notes: notes || undefined,
      }).unwrap();

      const freshUser = await triggerGetMe().unwrap();
      await updateUser(freshUser);

      toastSuccess(
        'Setup Complete',
        'Your account is under review. We will email you as soon as it is approved, then you can sign in.',
      );
      // The account cannot be used until an admin approves it.
      await logout();
      router.replace(ROUTES.AUTH.LOGIN);
    } catch (error) {
      toastError(extractErrorMessage(error, 'Could not save your installation info. Try again.'));
    }
  };

  return {
    installationName, setInstallationName,
    address, setAddress: handleChangeAddress,
    handleSelectAddress,
    gpsLocation,
    handleUseCurrentLocation,
    isLocating,
    branch, setBranch,
    hoursFromDate, setHoursFromDate,
    hoursToDate, setHoursToDate,
    hoursFromLabel: hoursFromDate ? formatTime(hoursFromDate) : '',
    hoursToLabel: hoursToDate ? formatTime(hoursToDate) : '',
    emergencyNumber, setEmergencyNumber,
    housingPhone, setHousingPhone,
    housingBuilding, setHousingBuilding,
    transportPhone, setTransportPhone,
    transportBuilding, setTransportBuilding,
    familyPhone, setFamilyPhone,
    familyBuilding, setFamilyBuilding,
    website, setWebsite,
    notes, setNotes,
    isSubmitting,
    handleSubmit,
  };
};