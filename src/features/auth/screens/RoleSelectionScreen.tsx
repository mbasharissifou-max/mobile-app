import React from "react";
import { View, Text, ScrollView } from "react-native";
import { ScreenWrapper } from "../../../shared/components/layout/ScreenWrapper";
import { OptionCard } from "../components/OptionCard";
import { Button } from "../../../shared/components/ui/Button";
import { useRoleSelection } from "../hooks/useRoleSelection";
import { UserRole } from "@/constants/enums";
export default function RoleSelectionScreen() {
  const { selectedRole, setSelectedRole, roles, isLoading, handleContinue } = useRoleSelection();
  const totalSteps = selectedRole === UserRole.PARTNER ? 2 : 2; // all roles are 2 steps now

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={20} safeTop={false} safeBottom={false}>
      <View className="flex-1 pt-3">
        
        {/* --- EXACT FIGMA HEADER --- */}
        <Text className="text-[11px] font-bold text-[#275DAD] tracking-[1.1px] uppercase">
           Step 1 of {totalSteps}
        </Text>
        <Text className="text-[26px] font-bold text-[#111827] tracking-[-0.5px] mt-1">
          Select Your Role
        </Text>
        <Text className="text-[13px] text-[#6B7280] mt-1 leading-5">
          Choose how you'll use HouseOps to personalize your experience.
        </Text>

        {/* --- ROLE CARDS --- */}
        <ScrollView showsVerticalScrollIndicator={false} className="mt-4">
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

        {/* --- FOOTER BUTTON --- */}
        <View className="mt-auto pt-4 pb-2">
          <Button 
            title="Continue" 
            onPress={handleContinue} 
            loading={isLoading} 
          />
        </View>

      </View>
    </ScreenWrapper>
  );
}