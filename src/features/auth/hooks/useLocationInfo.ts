import { useState } from 'react';
import { router } from 'expo-router';
import { onboardingService } from '../../onboarding/services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export const useLocationInfo = () => {
  const [currentCity, setCurrentCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [movingDate, setMovingDate] = useState('');
  const [rawMovingDate, setRawMovingDate] = useState(new Date());
  
  // FIX 1: Ensure the picker is strictly false on load
  const [showDatePicker, setShowDatePicker] = useState(false); 
  
  const [isLocating, setIsLocating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    // Simulate getting location
    setTimeout(() => {
      setCurrentCity('San Antonio, TX');
      setIsLocating(false);
      toast.success('Location Found', 'We filled in your current city.');
    }, 1500);
  };

  // FIX 2: Prevent crashes if the date is null/undefined
  const handleSelectDate = (date: Date | undefined) => {
    if (!date) {
      setShowDatePicker(false);
      return;
    }
    setRawMovingDate(date);
    // Format date safely
    const formattedDate = date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
    setMovingDate(formattedDate);
    setShowDatePicker(false);
  };

  const handleContinue = async () => {
    if (!currentCity || !destinationCity) {
      toast.error('Missing Info', 'Please fill in both locations.');
      return;
    }
    setIsLoading(true);
    try {
      await onboardingService.saveLocation({ currentCity, destinationCity, movingDate });
      router.replace(ROUTES.MILITARY.HOME);
    } catch {
      toast.error('Error', 'Could not save your location info. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { 
    currentLocation: currentCity, 
    setCurrentLocation: setCurrentCity,
    movingTo: destinationCity, 
    setMovingTo: setDestinationCity,
    movingDate, 
    rawMovingDate, 
    showDatePicker, 
    setShowDatePicker,
    handleSelectDate, 
    handleUseCurrentLocation, 
    isLocating, 
    isLoading, 
    handleFinish: handleContinue 
  };
};