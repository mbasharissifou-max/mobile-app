// src/features/auth/hooks/useLocationInfo.ts
import { useState } from 'react';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { useCompleteMilitaryProfileMutation, useLazyGetMeQuery } from '../services/authApi';
import { fetchPlaceSuggestions, reverseGeocode, PlaceSuggestion } from '../../../services/googlePlaces';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const useLocationInfo = () => {
  const [currentCity, setCurrentCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');

  const [currentCoords, setCurrentCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [destinationCoords, setDestinationCoords] = useState<{ lat: number; lng: number } | null>(null);

  const [movingDate, setMovingDate] = useState('');
  const [rawMovingDate, setRawMovingDate] = useState<Date | null>(null);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const [completeMilitaryProfile, { isLoading }] = useCompleteMilitaryProfileMutation();
  const [triggerGetMe] = useLazyGetMeQuery();
  const { updateUser } = useAuth();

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
      setCurrentCoords({ lat: latitude, lng: longitude });

      const city = await reverseGeocode(latitude, longitude);
      setCurrentCity(city);
      toastSuccess('Location Found', 'We filled in your current city.');
    } catch {
      toastError('Location Error', "Couldn't find your current location. Try entering it manually.");
    } finally {
      setIsLocating(false);
    }
  };

  // Fired when the user picks a suggestion from the autocomplete dropdown
  // on the Current Location field (typed search, not the GPS button).
  // Geoapify's autocomplete response already includes lat/lng per feature,
  // so no second "place details" round-trip is needed here.
  const handleSelectCurrent = (suggestion: PlaceSuggestion) => {
    setCurrentCity(suggestion.description);
    setCurrentCoords({ lat: suggestion.lat, lng: suggestion.lng });
  };

  // Typing manually (without picking a suggestion) invalidates any
  // previously-resolved coordinates — same pattern as the destination
  // field, so handleFinish's currentCoords check stays a reliable signal
  // that the text and the coordinates actually match.
  const handleChangeCurrent = (text: string) => {
    setCurrentCity(text);
    setCurrentCoords(null);
  };

  const handleSelectDestination = (suggestion: PlaceSuggestion) => {
    setDestinationCity(suggestion.description);
    setDestinationCoords({ lat: suggestion.lat, lng: suggestion.lng });
  };

  const handleChangeDestination = (text: string) => {
    setDestinationCity(text);
    setDestinationCoords(null);
  };

  const handleSelectDate = (date: Date | undefined) => {
    if (!date) {
      setShowDatePicker(false);
      return;
    }
    setRawMovingDate(date);
    const isoDate = date.toISOString().slice(0, 10);
    setMovingDate(isoDate);
    setShowDatePicker(false);
  };

  const handleFinish = async () => {
    if (!currentCity || !destinationCity) {
      toastError('Missing Info', 'Please fill in both locations.');
      return;
    }
    if (!currentCoords) {
      toastError('Missing Info', 'Please pick your current location from the suggestions list, or use the location icon.');
      return;
    }
    if (!destinationCoords) {
      toastError('Missing Info', 'Please pick your destination city from the suggestions list.');
      return;
    }
    if (!movingDate) {
      toastError('Missing Info', 'Please choose a moving date.');
      return;
    }

    try {
      await completeMilitaryProfile({
        currentLatitude: currentCoords.lat,
        currentLongitude: currentCoords.lng,
        destinationLatitude: destinationCoords.lat,
        destinationLongitude: destinationCoords.lng,
        movingDate,
        // --- ADDED --- currentCity/destinationCity were already resolved
        // above (autocomplete selection or reverseGeocode()) and held in
        // state, but were never sent — only the coordinates were. The
        // backend needs these two strings to create the user's PCS Move.
        currentCity,
        destinationCity,
      }).unwrap();

      // Backend has set profileCompletedAt on the User row, but the
      // mutation above returns the MilitaryProfile, not User — refetch
      // the canonical user so AuthContext/AsyncStorage aren't stale on
      // next launch. Never hand-construct profileCompletedAt client-side.
      const freshUser = await triggerGetMe().unwrap();
      await updateUser(freshUser);

      toastSuccess('Setup Complete', "You're all set.");
      router.replace(ROUTES.MILITARY.HOME);
    } catch (error) {
      toastError(extractErrorMessage(error, 'Could not save your location info. Try again.'));
    }
  };

  return {
    currentLocation: currentCity,
    setCurrentLocation: handleChangeCurrent,
    handleSelectCurrent,
    movingTo: destinationCity,
    setMovingTo: handleChangeDestination,
    handleSelectDestination,
    movingDate: rawMovingDate
      ? rawMovingDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : '',
    rawMovingDate,
    showDatePicker,
    setShowDatePicker,
    handleSelectDate,
    handleUseCurrentLocation,
    isLocating,
    isLoading,
    handleFinish,
  };
};