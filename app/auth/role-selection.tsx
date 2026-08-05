import React from "react";
import { View, Text, ScrollView } from "react-native";
import BackgroundContainer from "@components/ui/BackgroundContainer";
import AuthWrapperContainer from "@components/ui/auth/AuthWrapperContainer";
import { AuthHeader } from "@components/ui/auth/AuthHeader";
import { OptionCard } from "@components/ui/auth/OptionCard";
import { Button } from "@components/ui/Button";
import { useRoleSelection } from "@src/hooks/onboarding/useRoleSelection";

export default function RoleSelectionScreen() {
  const { selectedRole, setSelectedRole, roles, isLoading, handleContinue } = useRoleSelection();

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <View className="w-full max-w-md">
      {/* Step Indicator */}
          <Text className="text-base font-bold text-[#275DAD] uppercase tracking-wider mb-4">
            Step 1 of 2
          </Text>
</View>
          <AuthHeader
            title="Select Your Role"
            subtitle="Choose How You'll Use HouseOps to Personalize Your Experience."
            showBack={false}
            centered={false}
          />

    
          <ScrollView showsVerticalScrollIndicator={false} className="w-full">
            {roles.map((role) => (
              <OptionCard
                key={role.id}
                title={role.title}
                subtitle={role.subtitle}
                iconName={role.iconName}
                selected={selectedRole === role.id}
                onPress={() => setSelectedRole(role.id)}
              />
            ))}
          </ScrollView>

          <View className="mt-6 w-full max-w-md">
            <Button
              title="Continue"
              onPress={handleContinue}
              loading={isLoading}
              className="w-full"
            />
          </View>
      </View>
    </BackgroundContainer>
  );
}