import React from "react";
import { View, Pressable, Text } from "react-native";
import { router } from "expo-router";
import BackgroundContainer from "@components/ui/BackgroundContainer";
import AuthWrapperContainer from "@/src/features/auth/components/AuthWrapperContainer";
import { BrandHeader } from "@/src/features/auth/components/BrandHeader";
import { AuthHeader } from "@/src/features/auth/components/AuthHeader";
import { AvatarPicker } from "@/src/features/auth/components/AvatarPicker";
import { Input } from "@/src/features/auth/components/Input";
import { Checkbox } from "@/src/features/auth/components/Checkbox";
import { Button } from "@components/ui/Button";
import { useSignUp } from "@/src/features/auth/hooks/useSignUp";

export default function SignUpScreen() {
  // Destructure all the state and functions from our custom hook
  const {
    fullName, setFullName,
    email, setEmail,
    phone, setPhone,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    acceptedTerms, setAcceptedTerms,
    optInUpdates, setOptInUpdates, // Assuming you added this to the hook, if not, you can use local state
    isLoading, handleSignUp
  } = useSignUp();

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-6">
        {/* Top Brand Header */}
        <BrandHeader />

        {/* Main Glass Wrapper */}
        <AuthWrapperContainer>
          {/* Avatar Picker */}
          <AvatarPicker onPress={() => console.log("Pick Avatar")} />

          {/* Centered Auth Header */}
          <AuthHeader
            title="Create Account"
            subtitle="Join the HouseOps military community"
            showBack={false}
            centered={true}
          />

          {/* Form Inputs */}
          <View className="gap-y-1 mt-2">
            <Input
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="John Williams"
            />
            <Input
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="john.williams@email.com"
              keyboardType="email-address"
            />
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
            />
            <Input
              label="Create Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Min. 8 characters"
              secureTextEntry
            />
            <Input
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Re-enter your password"
              secureTextEntry
            />
          </View>

          {/* Checkboxes with Subtitles */}
          <View className="gap-y-3 mt-3 mb-6">
            <Checkbox
              label="I accept the Privacy Policy & Terms"
              subtitle="Required to create your account"
              checked={acceptedTerms}
              onPress={() => setAcceptedTerms(!acceptedTerms)}
            />
            <Checkbox
              label="Receive relocation tips & updates"
              subtitle="Optional — unsubscribe anytime"
              checked={optInUpdates}
              onPress={() => setOptInUpdates(!optInUpdates)}
            />
          </View>

          {/* Create Button - NOW WIRED UP CORRECTLY */}
          <Button
            title="Create My Account"
            onPress={handleSignUp}
            loading={isLoading}
            className="w-full"
          />
        </AuthWrapperContainer>
      </View>

      <View>     
        <Pressable
          onPress={() => router.replace("/auth/login")}
          className="items-center mt-5 mb-6"
        >
          <Text className="text-gray-500 font-medium text-base">
            Already have an account?{" "}
            <Text className="text-[#275DAD] font-bold">Sign In</Text>
          </Text>
        </Pressable>
      </View>
    </BackgroundContainer>
  );
}