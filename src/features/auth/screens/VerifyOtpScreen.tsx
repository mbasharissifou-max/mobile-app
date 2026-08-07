import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useVerifyOtp } from '../hooks/useVerifyOtp';

export default function VerifyOtpScreen() {
  const { otp, setOtp, isLoading, handleVerify } = useVerifyOtp();
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="Verify Code" subtitle="Enter the 6-digit code sent to your email." showBack />
        <AuthWrapperContainer>
          <Input label="Verification Code" value={otp} onChangeText={setOtp} placeholder="123456" keyboardType="numeric" maxLength={6} />
          <Button title="Verify Code" onPress={handleVerify} loading={isLoading} />
        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}