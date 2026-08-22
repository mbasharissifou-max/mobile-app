import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { useLogin } from '../hooks/useLogin';
import { ROUTES } from '../../../constants/routes';
import { Ionicons } from '@expo/vector-icons';
import LogoIcon from '@assets/illustrations/houseops_logo.svg';

export default function LoginScreen() {
  const { email, setEmail, password, setPassword, rememberMe, setRememberMe, isLoading, handleLogin } = useLogin();

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={24} safeTop={false} safeBottom={false}>
      <View className="flex-1 justify-center items-center w-full py-10">
        
        {/* --- EXACT FIGMA TOP HEADER (Fixed to Left) --- */}
        <View className="w-full flex-row items-center justify-start mb-8">
          <LogoIcon width={30} height={30} />
          <Text className="text-3xl font-bold text-[#163B73] ml-2.5 tracking-[-0.5px]">
            HouseOps
          </Text>
        </View>

        {/* --- GLASS CARD --- */}
        <AuthWrapperContainer style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
          
          {/* --- HEADER TEXT --- */}
          <Text className="text-[26px] font-bold text-[#111827] tracking-[-0.5px] leading-[39px]">
            Welcome Back
          </Text>
          <Text className="text-[14px] text-[#6B7280] mt-1 leading-[21px]">
            Sign in to your HouseOps account
          </Text>

          {/* --- INPUTS --- */}
          <View className="mt-6 gap-[14px]">
            <Input 
              label="Email Address" 
              value={email} 
              onChangeText={setEmail} 
              placeholder="your@email.com" 
              keyboardType="email-address" 
              iconName="mail-outline"
            />
            <Input 
              label="Password" 
              value={password} 
              onChangeText={setPassword} 
              placeholder="Enter your password" 
              secureTextEntry 
              iconName="lock-closed-outline"
            />
          </View>

          {/* --- REMEMBER ME & FORGOT PASSWORD --- */}
          <View className="flex-row justify-between items-center mt-4">
           <Pressable onPress={() => setRememberMe(!rememberMe)} className="flex-row items-center gap-3">
              <View className={`w-[22px] h-[22px] rounded-[7px] border-[1.2px] items-center justify-center ${rememberMe ? 'bg-[#163B73] border-[#163B73]' : 'border-[#E5E7EB] bg-white'}`}>
                {rememberMe && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
              <Text className="text-[14px] font-medium text-[#111827] leading-[21px]">Remember me</Text>
            </Pressable>
            
            <Pressable onPress={() => router.push(ROUTES.AUTH.FORGOT_PASSWORD)}>
              <Text className="text-[14px] font-semibold text-[#275DAD] leading-[21px]">Forgot Password?</Text>
            </Pressable>
          </View>

          {/* --- PRIMARY BUTTON --- */}
          <View className="mt-5">
            <Button title="Sign In to HouseOps" onPress={handleLogin} loading={isLoading} />
          </View>

          {/* --- DIVIDER --- */}
          <View className="flex-row items-center mt-5 gap-3">
            <View className="flex-1 h-px bg-[#E5E7EB]" />
            <Text className="text-[13px] text-[#6B7280] leading-[20px]">or continue with</Text>
            <View className="flex-1 h-px bg-[#E5E7EB]" />
          </View>

          {/* --- SOCIAL BUTTONS --- */}
          <Pressable 
            className="flex-row items-center justify-center gap-2.5 h-[56px] rounded-[18px] border-[1.2px] border-[#E5E7EB] bg-white mt-5"
            style={{ shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 }}
          >
            <Ionicons name="logo-google" size={20} color="#4285F4" />
            <Text className="text-[16px] font-medium text-[#111827]">Continue with Google</Text>
          </Pressable>

          <Pressable 
            className="flex-row items-center justify-center gap-2.5 h-[56px] rounded-[18px] border-[1.2px] border-[#E5E7EB] bg-white mt-2.5"
            style={{ shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 }}
          >
            <Ionicons name="logo-apple" size={20} color="#111827" />
            <Text className="text-[16px] font-medium text-[#111827]">Continue with Apple</Text>
          </Pressable>

        </AuthWrapperContainer>

        {/* --- FOOTER --- */}
        <View className="mt-6 flex-row justify-center items-center gap-1.5">
          <Text className="text-[14px] text-[#6B7280]">Don't have an account?</Text>
          <Pressable onPress={() => router.push(ROUTES.AUTH.SIGN_UP)}>
            <Text className="text-[14px] font-semibold text-[#275DAD]">Create Account</Text>
          </Pressable>
        </View>

      </View>
    </ScreenWrapper>
  );
}