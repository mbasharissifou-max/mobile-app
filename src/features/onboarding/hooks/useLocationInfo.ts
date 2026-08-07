import { useState } from 'react';
import { router } from 'expo-router';
import { onboardingService } from '../services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export const useLocationInfo = () => {
  const [currentCity, setCurrentCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [movingDate, setMovingDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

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

  return { currentCity, setCurrentCity, destinationCity, setDestinationCity, movingDate, setMovingDate, isLoading, handleContinue };
};