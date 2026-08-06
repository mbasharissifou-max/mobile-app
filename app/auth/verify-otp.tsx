import React from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import { Button } from "@//shared/components/ui/Button";
import { AuthHeader } from "@//features/auth/components/AuthHeader";
import { Ionicons } from "@expo/vector-icons";
import AuthWrapperContainer from "@//features/auth/components/AuthWrapperContainer";
import { useVerifyOtp } from "@//features/auth/hooks/useVerifyOtp";
import { router } from "expo-router";
export default function VerifyOtpScreen() {
  const { otp, inputRefs, isLoading, handleChangeText, handleKeyPress, handleVerifyOtp, handleResendOtp } = useVerifyOtp();

  const LockIcon = (
    <View className="w-20 h-20 bg-blue-50 rounded-full items-center justify-center">
      <Ionicons name="lock-closed" size={36} color="#275DAD" />
    </View>
  );

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <AuthWrapperContainer>
          <AuthHeader title="OTP Verification" subtitle="Enter the 6-digit verification code sent to your Email Address" showBack={true} icon={LockIcon} centered={true} />
          
          <View className="flex-row justify-between mb-8">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref; }}
                value={digit}
                onChangeText={(text) => handleChangeText(text, index)}
                onKeyPress={(e) => handleKeyPress(e.nativeEvent.key, index)}
                maxLength={1}
                keyboardType="number-pad"
                className={`w-11 h-14 bg-white text-center text-xl font-bold rounded-2xl border-[1.2px] ${digit ? "border-[#275DAD]" : "border-gray-200"}`}
              />
            ))}
          </View>

          <View className="flex-row justify-center items-center mb-6 gap-x-3">
            <Pressable className="active:opacity-70" onPress={handleResendOtp}>
              <Text className="text-[#275DAD] font-semibold text-sm">Resend Code</Text>
            </Pressable>
            <Text className="text-gray-300 font-medium">|</Text>
            <Pressable className="active:opacity-70" onPress={() => router.back()}>
              <Text className="text-[#275DAD] font-semibold text-sm">Change Email</Text>
            </Pressable>
          </View>

          <Button title="Verify OTP" onPress={handleVerifyOtp} loading={isLoading} className="w-full" />
        </AuthWrapperContainer>
      </View>
    </BackgroundContainer>
  );
}