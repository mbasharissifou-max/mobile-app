import React from "react";
import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import AuthWrapperContainer from "@//features/auth/components/AuthWrapperContainer";
import { Button } from "@//shared/components/ui/Button";
import { Input } from "@//features/auth/components/Input";
import { SocialButton } from "@//features/auth/components/SocialButton";
import { AuthHeader } from "@//features/auth/components/AuthHeader";
import { BrandHeader } from "@//features/auth/components/BrandHeader";
import { useLogin } from "@//features/auth/hooks/useLogin";

export default function LoginScreen() {
  const { email, setEmail, password, setPassword, isLoading, handleLogin } = useLogin();

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Welcome Back" subtitle="Sign in to your HouseOps account" showBack={false} centered={false} />

          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />

          <View className="flex-row justify-between items-center mb-8 mt-2">
            <Pressable className="flex-row items-center">
              <View className="w-5 h-5 rounded-md border-2 border-gray-300 bg-white mr-2" />
              <Text className="text-gray-600">Remember me</Text>
            </Pressable>
            <Pressable onPress={() => router.push("/auth/forgot-password")}>
              <Text className="text-[#275DAD] font-semibold">Forgot Password?</Text>
            </Pressable>
          </View>

          <Button title="Sign In to HouseOps" onPress={handleLogin} loading={isLoading} className="w-full" />

          <View className="flex-row items-center my-8">
            <View className="flex-1 h-px bg-gray-200" />
            <Text className="mx-4 text-gray-400">or continue with</Text>
            <View className="flex-1 h-px bg-gray-200" />
          </View>

          <View className="gap-3 mb-8">
            <SocialButton title="Continue with Google" iconName="logo-google" onPress={() => {}} />
          </View>
        </AuthWrapperContainer>
        
        <View className="mt-6">
          <Pressable onPress={() => router.push("/auth/sign-up")} className="items-center">
            <Text className="text-gray-500">
              Don't have an account?{" "}
              <Text className="text-[#275DAD] font-bold">Create Account</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </BackgroundContainer>
  );
}