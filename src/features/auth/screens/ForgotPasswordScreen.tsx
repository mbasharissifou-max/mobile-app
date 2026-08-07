import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useForgotPassword } from '../hooks/useForgotPassword';

export default function ForgotPasswordScreen() {
  const { email, setEmail, isLoading, handleSendOTP } = useForgotPassword();
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="Forgot Password?" subtitle="No worries! Enter your registered email and we'll send you a reset code." showBack />
        <AuthWrapperContainer>
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Button title="Send OTP" onPress={handleSendOTP} loading={isLoading} />
        </AuthWrapperContainer>
        <Text className="text-center text-xs text-text-muted mt-4">Reset codes expire after 30 minutes for your security.</Text>
      </View>
    </ScreenWrapper>
  );
}