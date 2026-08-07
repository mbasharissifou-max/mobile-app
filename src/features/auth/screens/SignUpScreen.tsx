import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { BrandHeader } from '../components/BrandHeader';
import { useSignUp } from '../hooks/useSignUp';
import { ROUTES } from '../../../constants/routes';

export default function SignUpScreen() {
  const { fullName, setFullName, email, setEmail, phone, setPhone, password, setPassword, confirmPassword, setConfirmPassword, acceptedTerms, setAcceptedTerms, isLoading, handleSignUp } = useSignUp();

  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Create Account" subtitle="Join HouseOps to simplify your PCS move" showBack />
          
          <Input label="Full Name" value={fullName} onChangeText={setFullName} placeholder="John Doe" />
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Phone Number" value={phone} onChangeText={setPhone} placeholder="(555) 555-5555" keyboardType="phone-pad" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />

          <Pressable onPress={() => setAcceptedTerms(!acceptedTerms)} className="flex-row items-center mb-6 mt-2">
            <View className={`w-5 h-5 rounded-md border-2 mr-2 items-center justify-center ${acceptedTerms ? 'bg-primary border-primary' : 'border-border bg-white'}`}>
              {acceptedTerms && <Text className="text-white text-xs font-bold">✓</Text>}
            </View>
            <Text className="text-text-secondary text-sm flex-1">I agree to the Terms of Service and Privacy Policy</Text>
          </Pressable>

          <Button title="Create Account" onPress={handleSignUp} loading={isLoading} />
        </AuthWrapperContainer>

        <View className="mt-6">
          <Pressable onPress={() => router.push(ROUTES.AUTH.LOGIN)} className="items-center">
            <Text className="text-text-secondary text-sm">
              Already have an account?{' '}
              <Text className="text-primary-light font-bold">Sign In</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}