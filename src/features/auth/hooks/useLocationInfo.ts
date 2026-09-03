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
      toastError('Missing Info', 'Use "Use Current Location" to set your current position.');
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
    setCurrentLocation: setCurrentCity,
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