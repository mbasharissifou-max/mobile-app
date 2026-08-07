import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { AuthHeader } from '../../../features/auth/components/AuthHeader';
import { Input } from '../../../shared/components/ui/Input';
import { Button } from '../../../shared/components/ui/Button';
import { useLocationInfo } from '../hooks/useLocationInfo';

export default function LocationInfoScreen() {
  const { currentCity, setCurrentCity, destinationCity, setDestinationCity, isLoading, handleContinue } = useLocationInfo();

  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <Text className="text-base font-bold text-primary-light uppercase tracking-wider mb-4">Step 2 of 2</Text>
        <AuthHeader title="Moving Details" subtitle="Where are you coming from and where are you going?" />
        
        <Input label="Current Location" value={currentCity} onChangeText={setCurrentCity} placeholder="Enter current city" />
        <Input label="Moving To" value={destinationCity} onChangeText={setDestinationCity} placeholder="Enter destination city" />
        
        <View className="mt-6">
          <Button title="Finish Setup" onPress={handleContinue} loading={isLoading} />
        </View>
      </View>
    </ScreenWrapper>
  );
}