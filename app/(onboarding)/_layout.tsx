// app/onboarding/_layout.tsx
import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Change "onboarding" to "index" here */}
      <Stack.Screen name="index" /> 
      <Stack.Screen name="welcome" />
    </Stack>
  );
}