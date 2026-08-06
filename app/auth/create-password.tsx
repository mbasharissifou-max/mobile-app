import React from "react";
import { View, Text } from "react-native";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/features/auth/components/Input";
import { AuthHeader } from "@//features/auth/components/AuthHeader";
import { Ionicons } from "@expo/vector-icons";
import AuthWrapperContainer from "@//features/auth/components/AuthWrapperContainer";
import { useCreatePassword } from "@//features/auth/hooks/useCreatePassword";

export default function CreatePasswordScreen() {
  const { password, setPassword, confirmPassword, setConfirmPassword, isLoading, handleUpdatePassword } = useCreatePassword();

  const LockIcon = (
    <View className="w-20 h-20 bg-blue-50 rounded-full items-center justify-center">
      <Ionicons name="lock-closed" size={36} color="#275DAD" />
    </View>
  );

  // Password strength logic
  const getPasswordStrength = () => {
    if (password.length === 0) return null;
    if (password.length < 8)
      return { label: "Weak", color: "bg-red-500", text: "text-red-600", width: "w-1/3" };
    
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (hasLetter && hasNumber && hasSpecial)
      return { label: "Strong", color: "bg-green-500", text: "text-green-600", width: "w-full" };
    
    if (hasLetter && hasNumber)
      return { label: "Medium", color: "bg-yellow-500", text: "text-yellow-600", width: "w-2/3" };

    return { label: "Weak", color: "bg-red-500", text: "text-red-600", width: "w-1/3" };
  };

  const strength = getPasswordStrength();

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <AuthWrapperContainer>
          <AuthHeader
            title="Create New Password"
            subtitle="Your new password must be different from your previous password."
            showBack={true}
            icon={LockIcon}
            centered={true}
          />

          <Input
            label="New Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Min. 8 characters"
            secureTextEntry
          />

          {/* Strength Indicator */}
          {strength && (
            <View className="mb-4 -mt-1">
              <View className="flex-row justify-between items-center mb-1.5">
                <Text className="text-xs text-gray-500 font-medium">
                  Password Strength
                </Text>
                <Text className={`text-xs ${strength.text} font-bold`}>
                  {strength.label}
                </Text>
              </View>
              <View className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <View className={`h-full ${strength.color} ${strength.width} rounded-full`} />
              </View>
            </View>
          )}

          <Input
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter new password"
            secureTextEntry
          />

          <Button
            title="Update Password"
            onPress={handleUpdatePassword}
            loading={isLoading}
            className="w-full mt-2"
          />

          {/* Security Expiry Info Badge */}
          <View className="flex-row items-center bg-[#163B73]/[0.05] rounded-2xl p-4 mt-6 gap-x-3 border border-[#163B73]/10">
            <Ionicons name="shield-outline" size={20} color="#163B73" />
            <Text className="flex-1 text-[#163B73] text-sm font-medium leading-5">
              Make sure to use a strong password with letters, numbers, & symbols
            </Text>
          </View>
        </AuthWrapperContainer>
      </View>
    </BackgroundContainer>
  );
}