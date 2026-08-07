import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useCreatePassword } from '../hooks/useCreatePassword';

export default function CreatePasswordScreen() {
  const { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset } = useCreatePassword();
  const strength = getStrength();
  
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="New Password" subtitle="Create a strong password for your account." showBack />
        <AuthWrapperContainer>
          <Input label="New Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          {password.length > 0 && (
            <View className="mb-4">
              <Text className="text-xs text-text-muted mb-1">Password Strength: <Text className={strength === 'weak' ? 'text-error' : strength === 'medium' ? 'text-warning' : 'text-success'}>{strength}</Text></Text>
            </View>
          )}
          <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />
          <Button title="Reset Password" onPress={handleReset} loading={isLoading} />
        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}