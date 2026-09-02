import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { Checkbox } from '../components/Checkbox';
import { AvatarPicker } from '../components/AvatarPicker';
import { useSignUp } from '../hooks/useSignUp';
import { ROUTES } from '../../../constants/routes';
import LogoIcon from '@assets/illustrations/houseops_logo.svg';

export default function SignUpScreen() {
  const {
    fullName, setFullName,
    email, setEmail,
    phone, setPhone,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    acceptedTerms, setAcceptedTerms,
    optInUpdates, setOptInUpdates,
    avatarUri, pickAvatar,
    isLoading, handleSignUp,
  } = useSignUp();

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={24} safeTop={false} safeBottom={false}>
      <View className="flex-1 justify-center items-center w-full py-10">

        {/* --- TOP HEADER (Left Aligned) --- */}
        <View className="w-full flex-row items-center justify-start mb-8">
          <LogoIcon width={30} height={30} />
          <Text className="text-3xl font-bold text-[#163B73] ml-2.5 tracking-[-0.5px]">
            HouseOps
          </Text>
        </View>

        <AuthWrapperContainer style={{ paddingHorizontal: 24, paddingVertical: 24 }}>

          {/* --- AVATAR & HEADER SECTION (Centered) --- */}
          <View className="w-full items-center mb-6">
            <AvatarPicker onPress={pickAvatar} imageUri={avatarUri} />
            <Text className="text-[26px] font-bold text-[#111827] tracking-[-0.5px] leading-[39px] mt-6">
              Create Account
            </Text>
            <Text className="text-[14px] text-[#6B7280] mt-1 leading-[21px]">
              Join the HouseOps military community
            </Text>
          </View>

          {/* --- INPUTS --- */}
          <View className="gap-[14px]">
            <Input label="Full Name" value={fullName} onChangeText={setFullName} placeholder="John Doe" />
            <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
            <Input label="Phone Number" value={phone} onChangeText={setPhone} placeholder="(555) 555-5555" keyboardType="phone-pad" />
            <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
            <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />
          </View>

          {/* --- CHECKBOXES --- */}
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

          {/* --- BUTTON --- */}
          <Button title="Create Account" onPress={handleSignUp} loading={isLoading} />
        </AuthWrapperContainer>

        {/* --- FOOTER --- */}
        <View className="mt-6 flex-row justify-center items-center gap-1.5">
          <Text className="text-[14px] text-[#6B7280]">Already have an account?</Text>
          <Pressable onPress={() => router.push(ROUTES.AUTH.LOGIN)}>
            <Text className="text-[14px] font-semibold text-[#275DAD]">Sign In</Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}