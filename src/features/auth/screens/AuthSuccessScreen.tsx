import React from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { ROUTES } from '../../../constants/routes';
import { Ionicons } from '@expo/vector-icons';

export default function AuthSuccessScreen() {
  return (
    <ScreenWrapper contentPadding={28} safeTop={false} safeBottom={false}>
      <View className="flex-1 items-center justify-center">
        
        {/* --- EXACT FIGMA 100x100 ICON CONTAINER --- */}
        <View 
          className="w-[100px] h-[100px] rounded-[50px] items-center justify-center mb-6"
          style={{ backgroundColor: 'rgba(34, 197, 94, 0.133)' }}
        >
          <View 
            className="w-20 h-20 rounded-[40px] items-center justify-center"
            style={{ backgroundColor: '#22C55E' }}
          >
            <Ionicons name="checkmark-sharp" size={34} color="#FFFFFF" />
          </View>
        </View>

        {/* --- HEADER TEXT --- */}
        <Text className="text-[26px] font-bold text-[#111827] text-center tracking-[-0.5px] leading-[39px] mb-2">
          Password Updated!
        </Text>
        
        {/* --- SUBTEXT --- */}
        <Text className="text-[14px] text-[#6B7280] text-center leading-[23px] max-w-[260px]">
          Your password has been updated successfully. You can now log in with your new password.
        </Text>

        {/* --- BUTTON --- */}
        <View className="w-full mt-6">
          <Button 
            title="Back to Sign In" 
            onPress={() => router.replace(ROUTES.AUTH.LOGIN)} 
          />
        </View>

      </View>
    </ScreenWrapper>
  );
}