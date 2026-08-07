import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { BrandHeader } from '../components/BrandHeader';
import { SocialButton } from '../components/SocialButton';
import { useLogin } from '../hooks/useLogin';
import { ROUTES } from '../../../constants/routes';

export default function LoginScreen() {
  const { email, setEmail, password, setPassword, isLoading, handleLogin } = useLogin();
  
  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Welcome Back" subtitle="Sign in to your HouseOps account" showBack={false} />
          
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          
          <View className="flex-row justify-between items-center mb-8 mt-2">
            <Pressable className="flex-row items-center">
              <View className="w-5 h-5 rounded-md border-2 border-border bg-white mr-2" />
              <Text className="text-text-secondary text-sm">Remember me</Text>
            </Pressable>
            <Pressable onPress={() => router.push(ROUTES.AUTH.FORGOT_PASSWORD)}>
              <Text className="text-primary-light font-semibold text-sm">Forgot Password?</Text>
            </Pressable>
          </View>

          <Button title="Sign In to HouseOps" onPress={handleLogin} loading={isLoading} />
          
          <View className="flex-row items-center my-6">
            <View className="flex-1 h-px bg-border" />
            <Text className="mx-4 text-text-muted text-sm">or continue with</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          <SocialButton title="Continue with Google" iconName="logo-google" onPress={() => {}} />
        </AuthWrapperContainer>

        <View className="mt-6">
          <Pressable onPress={() => router.push(ROUTES.AUTH.SIGN_UP)} className="items-center">
            <Text className="text-text-secondary text-sm">
              Don't have an account? <Text className="text-primary-light font-bold">Create Account</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}