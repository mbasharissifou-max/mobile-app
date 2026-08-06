import React from "react";
import { View, Text } from "react-native";
import { router } from "expo-router";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import { Button } from "@//shared/components/ui/Button";
import { Ionicons } from "@expo/vector-icons";

export default function SuccessScreen() {
  return (
    <BackgroundContainer className="px-8">
      <View className="flex-1 items-center justify-center">
        {/* Success Checkmark Icon */}
        <View className="w-24 h-24 bg-green-100 rounded-full items-center justify-center mb-8">
          <View className="w-16 h-16 bg-green-500 rounded-full items-center justify-center">
            <Ionicons name="checkmark" size={40} color="white" />
          </View>
        </View>

        <Text className="text-3xl font-bold text-[#163B73] mb-3 text-center">
          Password Updated!
        </Text>
        <Text className="text-base text-gray-500 text-center mb-12">
          Your password has been updated successfully. You can now sign in with
          your new password.
        </Text>

        <Button
          title="Back to Sign In"
          onPress={() => router.replace("/auth/login")}
          className="w-full"
        />
      </View>
    </BackgroundContainer>
  );
}