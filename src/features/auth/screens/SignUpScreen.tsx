import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { BrandHeader } from '../components/BrandHeader';
import { Checkbox } from '../components/Checkbox'; // Restored your custom checkbox
import { useSignUp } from '../hooks/useSignUp';
import { ROUTES } from '../../../constants/routes';

export default function SignUpScreen() {
  const { fullName, setFullName, email, setEmail, phone, setPhone, password, setPassword, confirmPassword, setConfirmPassword, acceptedTerms, setAcceptedTerms, optInUpdates, setOptInUpdates, isLoading, handleSignUp } = useSignUp();

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Create Account" subtitle="Join HouseOps to simplify your PCS move" showBack />
          
          <Input label="Full Name" value={fullName} onChangeText={setFullName} placeholder="John Doe" />
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Phone Number" value={phone} onChangeText={setPhone} placeholder="(555) 555-5555" keyboardType="phone-pad" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />

          <View className="mt-4 mb-2">
            <Checkbox
              label="I agree to the Terms of Service and Privacy Policy"
              checked={acceptedTerms}
              onPress={() => setAcceptedTerms(!acceptedTerms)}
            />
          </View>

          <View className="mb-6">
            <Checkbox
              label="Send me PCS updates and military housing news"
              checked={optInUpdates}
              onPress={() => setOptInUpdates(!optInUpdates)}
            />
          </View>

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