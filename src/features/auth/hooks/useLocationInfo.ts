// src/features/auth/hooks/useLocationInfo.ts
import { useState } from 'react';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { useCompleteMilitaryProfileMutation } from '../services/authApi';
import { fetchPlaceDetails, reverseGeocode, PlaceSuggestion } from '../../../services/googlePlaces';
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
  const [isResolvingCurrent, setIsResolvingCurrent] = useState(false);
  const [isResolvingDestination, setIsResolvingDestination] = useState(false);

  const [completeMilitaryProfile, { isLoading }] = useCompleteMilitaryProfileMutation();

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
  const handleSelectCurrent = async (suggestion: PlaceSuggestion) => {
    setCurrentCity(suggestion.description);
    setIsResolvingCurrent(true);
    try {
      const details = await fetchPlaceDetails(suggestion.placeId);
      setCurrentCoords({ lat: details.lat, lng: details.lng });
    } catch {
      setCurrentCoords(null);
      toastError('Location Error', "Couldn't resolve that location. Please pick it from the list again.");
    } finally {
      setIsResolvingCurrent(false);
    }
  };

  // Typing manually (without picking a suggestion) invalidates any
  // previously-resolved coordinates — same pattern as the destination
  // field, so handleFinish's currentCoords check stays a reliable signal
  // that the text and the coordinates actually match.
  const handleChangeCurrent = (text: string) => {
    setCurrentCity(text);
    setCurrentCoords(null);
  };

  const handleSelectDestination = async (suggestion: PlaceSuggestion) => {
    setDestinationCity(suggestion.description);
    setIsResolvingDestination(true);
    try {
      const details = await fetchPlaceDetails(suggestion.placeId);
      setDestinationCoords({ lat: details.lat, lng: details.lng });
    } catch {
      setDestinationCoords(null);
      toastError('Location Error', "Couldn't resolve that destination. Please pick it from the list again.");
    } finally {
      setIsResolvingDestination(false);
    }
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
      }).unwrap();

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
    isResolvingCurrent,
    movingTo: destinationCity,
    setMovingTo: handleChangeDestination,
    handleSelectDestination,
    isResolvingDestination,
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