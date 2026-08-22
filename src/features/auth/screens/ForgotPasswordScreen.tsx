import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../shared/theme';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';

export default function ForgotPasswordScreen() {
  const { email, setEmail, isLoading, handleSendOTP } = useForgotPassword();

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={20} safeTop={false} safeBottom={false}>
      <View className="w-full pt-3">
       <BackButton />

        {/* --- EXACT FIGMA 80x80 ICON CONTAINER --- */}
        <View className="w-full items-center mt-10 mb-8">
          <View 
            className="w-20 h-20 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(36, 87, 162, 0.13)', borderWidth: 2, borderColor: 'rgba(35, 84, 157, 0.05)' }}
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="lock-closed" size={24} color="#FFFFFF" />
            </LinearGradient>
          </View>
        </View>

        {/* --- GLASS CARD --- */}
        <AuthWrapperContainer style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
          
          {/* --- HEADER TEXT --- */}
          <Text className="text-[24px] font-bold text-[#111827] tracking-[-0.3px] leading-[36px]">
            Forgot Password?
          </Text>
          <Text className="text-[14px] text-[#6B7280] mt-2 leading-[23px]">
            No worries! Enter your registered email and we'll send you a reset code.
          </Text>

          {/* --- INPUT --- */}
          <View className="mt-6">
            <Input 
              label="Email Address" 
              value={email} 
              onChangeText={setEmail} 
              placeholder="your@email.com" 
              keyboardType="email-address" 
              iconName="mail-outline"
            />
          </View>

          {/* --- PRIMARY BUTTON --- */}
          <View className="mt-5">
            <Button title="Send OTP" onPress={handleSendOTP} loading={isLoading} />
          </View>

          {/* --- SECURITY MESSAGE BOX --- */}
          <View className="flex-row items-center mt-5 p-2.5 rounded-2xl gap-2" style={{ backgroundColor: 'rgba(22, 59, 115, 0.03)' }}>
            <Ionicons name="shield-checkmark-outline" size={14} color={colors.primary} />
            <Text className="text-[12px] text-[#163B73] leading-[18px] flex-1">
              Reset links expire after 30 minutes for your security.
            </Text>
          </View>

        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}
