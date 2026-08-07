import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { AuthHeader } from '../../../features/auth/components/AuthHeader';
import { OptionCard } from '../../../features/auth/components/OptionCard';
import { Button } from '../../../shared/components/ui/Button';
import { useRoleSelection } from '../hooks/useRoleSelection';

export default function RoleSelectionScreen() {
  const { selectedRole, setSelectedRole, roles, isLoading, handleContinue } = useRoleSelection();

  return (
    <ScreenWrapper scrollable padding={24}>
      <View className="flex-1 justify-center py-10">
        <Text className="text-base font-bold text-primary-light uppercase tracking-wider mb-4">
          Step 1 of 2
        </Text>
        <AuthHeader title="Select Your Role" subtitle="Choose how you'll use HouseOps." />
        <ScrollView showsVerticalScrollIndicator={false} className="w-full">
          {roles.map((role) => (
            <OptionCard
              key={role.id}
              title={role.title}
              subtitle={role.subtitle}
              iconName={role.iconName}
              isSelected={selectedRole === role.id}
              onPress={() => setSelectedRole(role.id)}
            />
          ))}
        </ScrollView>
        <View className="mt-6 w-full">
          <Button title="Continue" onPress={handleContinue} loading={isLoading} />
        </View>
      </View>
    </ScreenWrapper>
  );
}