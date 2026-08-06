import { useState } from 'react';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { onboardingService } from '@//features/onboarding/services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';

export const useLocationInfo = () => {
  const [currentLocation, setCurrentLocation] = useState('');
  const [movingTo, setMovingTo] = useState('');
  
  // Keep the raw Date object for the custom calendar state
  const [movingDate, setMovingDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [isLocating, setIsLocating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const toast = useToast();

  // Formatted string for display and API submission
  const formattedDate = movingDate 
    ? movingDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  const handleUseCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        toast.error('Permission Denied', 'Permission to access location was denied.');
        return;
      }

      setIsLocating(true);
      
      // Added timeout to prevent hanging on emulators
      let position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 5000,
      });
      
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const place = reverseGeocode[0];
        const cityString = [place.city, place.region].filter(Boolean).join(', ');
        setCurrentLocation(cityString || 'Current Location');
      }
    } catch (error: any) {
      // This will now tell you EXACTLY what went wrong
      const errorMsg = error?.message || "Unknown error";
      console.error("Location Error:", errorMsg);
      toast.error('Location Error', errorMsg);
    } finally {
      setIsLocating(false);
    }
  };

  // The new handler expected by our Custom Calendar
  const handleSelectDate = (date: Date) => {
    setMovingDate(date);
  };

  const handleFinish = async () => {
    if (!currentLocation || !movingTo || !movingDate) {
      toast.error('Missing Fields', 'Please fill out all location details.');
      return;
    }

    setIsLoading(true);
    try {
      await onboardingService.saveLocationInfo({ 
        currentLocation, 
        movingTo, 
        movingDate: formattedDate 
      });
      toast.success('Profile Complete!', 'Welcome to HouseOps. Please sign in.');
      router.replace('/auth/login');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save location info.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    currentLocation,
    setCurrentLocation,
    movingTo,
    setMovingTo,
    movingDate: formattedDate,       // String version for the input text display
    rawMovingDate: movingDate,       // Raw Date object for the calendar component
    showDatePicker,
    setShowDatePicker,
    handleSelectDate,                // Function for the calendar component
    handleUseCurrentLocation,
    isLocating,
    isLoading,
    handleFinish,
  };
};