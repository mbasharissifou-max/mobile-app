// src/features/auth/hooks/usePartnerSetup.ts
import { useState } from 'react';
import { router } from 'expo-router';
import { usePartnerSelfSetupMutation } from '../services/authApi';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';

export const usePartnerSetup = () => {
  const [installationName, setInstallationName] = useState('');
  const [address, setAddress] = useState('');
  const [gpsLocation, setGpsLocation] = useState('');
  const [baseType, setBaseType] = useState('');
  const [hoursFrom, setHoursFrom] = useState('');
  const [hoursTo, setHoursTo] = useState('');
  const [emergencyNumber, setEmergencyNumber] = useState('');
  const [housingPhone, setHousingPhone] = useState('');
  const [housingBuilding, setHousingBuilding] = useState('');
  const [transportPhone, setTransportPhone] = useState('');
  const [transportBuilding, setTransportBuilding] = useState('');
  const [familyPhone, setFamilyPhone] = useState('');
  const [familyBuilding, setFamilyBuilding] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');

  const [partnerSelfSetup, { isLoading: isSubmitting }] = usePartnerSelfSetupMutation();

  const handleSubmit = async () => {
    if (!installationName || !address || !baseType) {
      toastError('Missing Info', 'Please fill in the required fields.');
      return;
    }

    try {
      await partnerSelfSetup({
        installationName,
        address,
        gpsLocation: gpsLocation || undefined,
        baseType,
        hoursFrom: hoursFrom || undefined,
        hoursTo: hoursTo || undefined,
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

      toastSuccess('Setup Complete', 'Your installation info has been saved.');
      router.replace(ROUTES.PARTNER.HOME);
    } catch (error) {
      toastError(extractErrorMessage(error, 'Could not save your installation info. Try again.'));
    }
  };

  return {
    installationName, setInstallationName,
    address, setAddress,
    gpsLocation, setGpsLocation,
    baseType, setBaseType,
    hoursFrom, setHoursFrom,
    hoursTo, setHoursTo,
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