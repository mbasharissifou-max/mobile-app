import React from "react";
import { View, Text } from "react-native";
import BackgroundContainer from "@/shared/components/ui/BackgroundContainer";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/features/auth/components/Input";
import { AuthHeader } from "@/features/auth/components/AuthHeader";
import AuthWrapperContainer from "@/features/auth/components/AuthWrapperContainer";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";

import { Ionicons } from "@expo/vector-icons";
export default function ForgotPasswordScreen() {
  const { email, setEmail, isLoading, handleSendOtp } = useForgotPassword();

  const LockIcon = (
    <View className="w-20 h-20 bg-blue-50 rounded-full items-center justify-center">
      <Ionicons name="lock-closed" size={36} color="#275DAD" />
    </View>
  );

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <AuthWrapperContainer>
          <AuthHeader title="Forgot Password?" subtitle="No Worries! Enter your registered email and we'll send you a secure reset link." showBack={true} icon={LockIcon} centered={true} />
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Button title="Send OTP" onPress={handleSendOtp} loading={isLoading} className="w-full mt-2" />
          
          <View className="flex-row items-center bg-[#163B73]/[0.05] rounded-2xl p-4 mt-6 gap-x-3 border border-[#163B73]/10">
            <Ionicons name="shield-outline" size={20} color="#163B73" />
            <Text className="flex-1 text-[#163B73] text-sm font-medium leading-5">
              Reset links expire after 30 minutes for your security
            </Text>
          </View>
        </AuthWrapperContainer>
      </View>
    </BackgroundContainer>
  );
}