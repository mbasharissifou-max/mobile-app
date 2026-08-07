This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: node_modules, dist, coverage, .git, uploads, logs, *.log, *.png, *.jpg, *.jpeg, *.svg, *.pdf
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
.gitignore
app.json
app/_layout.tsx
app/(auth)/_layout.tsx
app/(auth)/create-password.tsx
app/(auth)/forgot-password.tsx
app/(auth)/location-info.tsx
app/(auth)/login.tsx
app/(auth)/role-selection.tsx
app/(auth)/sign-up.tsx
app/(auth)/success.tsx
app/(auth)/verify-otp.tsx
app/(military)/_layout.tsx
app/(military)/ai.tsx
app/(military)/index.tsx
app/(military)/messages.tsx
app/(military)/notifications.tsx
app/(military)/profile.tsx
app/(military)/search.tsx
app/(onboarding)/_layout.tsx
app/(onboarding)/index.tsx
app/(onboarding)/location-info.tsx
app/(onboarding)/role-selection.tsx
app/(onboarding)/welcome.tsx
app/index.tsx
assets/android-icon-background.png
assets/android-icon-foreground.png
assets/android-icon-monochrome.png
assets/bg.png
assets/favicon.png
assets/icon.png
assets/splash-icon.png
babel.config.js
global.css
metro.config.js
nativewind-env.d.ts
package.json
src/assets/bg.png
src/assets/illustrations/houseops_logo.svg
src/assets/illustrations/illustration_all_in_one.svg
src/assets/illustrations/illustration_landlord.svg
src/assets/illustrations/illustration_trusted.svg
src/assets/illustrations/illustration_welcome.svg
src/constants/enums.ts
src/constants/index.ts
src/constants/routes.ts
src/constants/storageKeys.ts
src/features/ai/screens/AIScreen.tsx
src/features/auth/components/AuthHeader.tsx
src/features/auth/components/AuthWrapperContainer.tsx
src/features/auth/components/BrandHeader.tsx
src/features/auth/components/OptionCard.tsx
src/features/auth/components/SocialButton.tsx
src/features/auth/hooks/useCreatePassword.ts
src/features/auth/hooks/useForgotPassword.ts
src/features/auth/hooks/useLogin.ts
src/features/auth/hooks/useSignUp.ts
src/features/auth/hooks/useVerifyOtp.ts
src/features/auth/screens/AuthSuccessScreen.tsx
src/features/auth/screens/CreatePasswordScreen.tsx
src/features/auth/screens/ForgotPasswordScreen.tsx
src/features/auth/screens/LoginScreen.tsx
src/features/auth/screens/SignUpScreen.tsx
src/features/auth/screens/VerifyOtpScreen.tsx
src/features/auth/services/authService.ts
src/features/auth/types/auth.types.ts
src/features/home/components/GreetingHeader.tsx
src/features/home/components/QuickActions.tsx
src/features/home/constants/dashboardData.ts
src/features/home/screens/HomeScreen.tsx
src/features/home/types/home.types.ts
src/features/messaging/screens/MessagesListScreen.tsx
src/features/notifications/components/NotificationCard.tsx
src/features/notifications/components/NotificationSection.tsx
src/features/notifications/screens/NotificationsScreen.tsx
src/features/notifications/types/notification.types.ts
src/features/onboarding/hooks/useLocationInfo.ts
src/features/onboarding/hooks/useRoleSelection.ts
src/features/onboarding/screens/LocationInfoScreen.tsx
src/features/onboarding/screens/RoleSelectionScreen.tsx
src/features/onboarding/screens/WelcomeScreen.tsx
src/features/onboarding/services/onboardingService.ts
src/features/onboarding/types/onboarding.types.ts
src/features/profile/screens/ProfileScreen.tsx
src/features/properties/screens/PropertyListScreen.tsx
src/providers/AppProviders.tsx
src/shared/components/index.ts
src/shared/components/layout/ScreenWrapper.tsx
src/shared/components/layout/SectionHeader.tsx
src/shared/components/ui/Avatar/Avatar.tsx
src/shared/components/ui/Avatar/index.ts
src/shared/components/ui/Button/Button.tsx
src/shared/components/ui/Button/index.ts
src/shared/components/ui/EmptyState/EmptyState.tsx
src/shared/components/ui/EmptyState/index.ts
src/shared/components/ui/Input/index.ts
src/shared/components/ui/Input/Input.tsx
src/shared/components/ui/Toast/index.ts
src/shared/components/ui/Toast/Toaster.tsx
src/shared/context/AuthContext.tsx
src/shared/context/MovePlanContext.tsx
src/shared/hooks/useDebounce.ts
src/shared/hooks/useToast.ts
src/shared/theme/colors.ts
src/shared/theme/index.ts
src/shared/theme/spacing.ts
src/shared/theme/typography.ts
src/shared/utils/emitter.ts
src/shared/utils/formatters.ts
src/shared/utils/toast.ts
src/shared/utils/validation.ts
src/types/index.ts
tailwind.config.js
tsconfig.json
types/images.d.ts
```

# Files

## File: app/(auth)/_layout.tsx
```typescript
import { Stack } from 'expo-router';
export default function AuthLayout() { return <Stack screenOptions={{ headerShown: false }} />; }
```

## File: app/(auth)/create-password.tsx
```typescript
export { default } from '../../src/features/auth/screens/CreatePasswordScreen';
```

## File: app/(auth)/forgot-password.tsx
```typescript
export { default } from '../../src/features/auth/screens/ForgotPasswordScreen';
```

## File: app/(auth)/location-info.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/LocationInfoScreen';
```

## File: app/(auth)/login.tsx
```typescript
export { default } from '../../src/features/auth/screens/LoginScreen';
```

## File: app/(auth)/role-selection.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/RoleSelectionScreen';
```

## File: app/(auth)/sign-up.tsx
```typescript
export { default } from '../../src/features/auth/screens/SignUpScreen';
```

## File: app/(auth)/success.tsx
```typescript
export { default } from '../../src/features/auth/screens/AuthSuccessScreen';
```

## File: app/(auth)/verify-otp.tsx
```typescript
export { default } from '../../src/features/auth/screens/VerifyOtpScreen';
```

## File: app/(military)/_layout.tsx
```typescript
// app/(military)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ROUTES } from '../../src/constants/routes';

function TabBarButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ width: 56, height: 56, borderRadius: 18, backgroundColor: '#163B73', alignItems: 'center', justifyContent: 'center', marginBottom: 8, shadowColor: '#163B73', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 10 }}>
      <Ionicons name="sparkles-outline" size={24} color="#F4C542" />
    </Pressable>
  );
}

export default function MilitaryLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#FFFFFF', borderTopWidth: 0, elevation: 20, shadowColor: '#163B73', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 16, height: 80, paddingBottom: 16, paddingTop: 8, borderRadius: 24, marginHorizontal: 16, marginBottom: 16, position: 'absolute' }, tabBarActiveTintColor: '#163B73', tabBarInactiveTintColor: '#99A1AF', tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 } }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: ({ color, size }) => <Ionicons name="search-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="ai" options={{ title: '', tabBarButton: () => <TabBarButton onPress={() => router.push(ROUTES.MILITARY.AI)} /> }} />
      <Tabs.Screen name="messages" options={{ title: 'Messages', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> }} />
    </Tabs>
  );
}
```

## File: app/(military)/ai.tsx
```typescript
export { default } from '../../src/features/ai/screens/AIScreen';
```

## File: app/(military)/index.tsx
```typescript
export { default } from '../../src/features/home/screens/HomeScreen';
```

## File: app/(military)/messages.tsx
```typescript
export { default } from '../../src/features/messaging/screens/MessagesListScreen';
```

## File: app/(military)/notifications.tsx
```typescript
export { default } from '../../src/features/notifications/screens/NotificationsScreen';
```

## File: app/(military)/profile.tsx
```typescript
export { default } from '../../src/features/profile/screens/ProfileScreen';
```

## File: app/(military)/search.tsx
```typescript
export { default } from '../../src/features/properties/screens/PropertyListScreen';
```

## File: app/(onboarding)/_layout.tsx
```typescript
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
```

## File: app/(onboarding)/index.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/WelcomeScreen';
```

## File: app/(onboarding)/location-info.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/LocationInfoScreen';
```

## File: app/(onboarding)/role-selection.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/RoleSelectionScreen';
```

## File: app/(onboarding)/welcome.tsx
```typescript
export { default } from '../../src/features/onboarding/screens/WelcomeScreen';
```

## File: src/constants/enums.ts
```typescript
// src/constants/enums.ts
export enum UserRole {
  MILITARY_FAMILY = 'military_family',
  LANDLORD = 'landlord',
  BASE_PARTNER = 'base_partner',
}

export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
  WARNING = 'warning',
}

export enum PropertyBadge {
  VERIFIED = 'verified',
  MILITARY_FRIENDLY = 'military_friendly',
  AVAILABLE = 'available',
}

export enum NotificationType {
  LANDLORD_REPLY = 'landlord_reply',
  PROPERTY_VERIFIED = 'property_verified',
  PCS_REMINDER = 'pcs_reminder',
  UTILITY_SETUP = 'utility_setup',
  JOB_POSTED = 'job_posted',
  BAH_UPDATED = 'bah_updated',
  AI_SUMMARY = 'ai_summary',
  SCHOOL_INFO = 'school_info',
  NEW_LISTING = 'new_listing',
}
```

## File: src/constants/index.ts
```typescript
export * from './routes';
export * from './storageKeys';
export * from './enums';
```

## File: src/constants/routes.ts
```typescript
// src/constants/routes.ts
export const ROUTES = {
  SPLASH: '/' as const,
  AUTH: {
    LOGIN: '/(auth)/login' as const,
    SIGN_UP: '/(auth)/sign-up' as const,
    FORGOT_PASSWORD: '/(auth)/forgot-password' as const,
    VERIFY_OTP: '/(auth)/verify-otp' as const,
    CREATE_PASSWORD: '/(auth)/create-password' as const,
    SUCCESS: '/(auth)/success' as const,
  },
  ONBOARDING: {
    WELCOME: '/(onboarding)/welcome' as const,
    ROLE_SELECTION: '/(onboarding)/role-selection' as const,
    LOCATION_INFO: '/(onboarding)/location-info' as const,
  },
  MILITARY: {
    HOME: '/(military)' as const,
    SEARCH: '/(military)/search' as const,
    MESSAGES: '/(military)/messages' as const,
    PROFILE: '/(military)/profile' as const,
    PROPERTIES: '/(military)/properties' as const,
    PROPERTY_DETAILS: (id: string) => `/(military)/properties/${id}` as const,
    NOTIFICATIONS: '/(military)/notifications' as const,
    AI: '/(military)/ai' as const,
    JOBS: '/(military)/jobs' as const,
    JOB_DETAILS: (id: string) => `/(military)/jobs/${id}` as const,
    UTILITIES: '/(military)/utilities' as const,
    RESOURCES: '/(military)/resources' as const,
    SETTINGS: '/(military)/settings' as const,
  },
} as const;
```

## File: src/constants/storageKeys.ts
```typescript
// src/constants/storageKeys.ts
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'houseops_auth_token',
  REFRESH_TOKEN: 'houseops_refresh_token',
  USER_ROLE: 'houseops_user_role',
  THEME: 'houseops_theme',
  ONBOARDING_COMPLETE: 'houseops_onboarding_complete',
} as const;
```

## File: src/features/ai/screens/AIScreen.tsx
```typescript
export default function AIScreen() { return null; }
```

## File: src/features/auth/screens/AuthSuccessScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { ROUTES } from '../../../constants/routes';

export default function AuthSuccessScreen() {
  return (
    <ScreenWrapper padding={24}>
      <View className="flex-1 justify-center items-center">
        <View className="w-24 h-24 bg-success/10 rounded-full items-center justify-center mb-6">
          <Text className="text-4xl">✓</Text>
        </View>
        <Text className="text-2xl font-bold text-text-primary mb-2">Success!</Text>
        <Text className="text-base text-text-secondary text-center mb-8">Your password has been reset successfully. You can now log in with your new password.</Text>
        <Button title="Back to Login" onPress={() => router.replace(ROUTES.AUTH.LOGIN)} />
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/screens/CreatePasswordScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useCreatePassword } from '../hooks/useCreatePassword';

export default function CreatePasswordScreen() {
  const { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset } = useCreatePassword();
  const strength = getStrength();
  
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="New Password" subtitle="Create a strong password for your account." showBack />
        <AuthWrapperContainer>
          <Input label="New Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          {password.length > 0 && (
            <View className="mb-4">
              <Text className="text-xs text-text-muted mb-1">Password Strength: <Text className={strength === 'weak' ? 'text-error' : strength === 'medium' ? 'text-warning' : 'text-success'}>{strength}</Text></Text>
            </View>
          )}
          <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />
          <Button title="Reset Password" onPress={handleReset} loading={isLoading} />
        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/screens/ForgotPasswordScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useForgotPassword } from '../hooks/useForgotPassword';

export default function ForgotPasswordScreen() {
  const { email, setEmail, isLoading, handleSendOTP } = useForgotPassword();
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="Forgot Password?" subtitle="No worries! Enter your registered email and we'll send you a reset code." showBack />
        <AuthWrapperContainer>
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Button title="Send OTP" onPress={handleSendOTP} loading={isLoading} />
        </AuthWrapperContainer>
        <Text className="text-center text-xs text-text-muted mt-4">Reset codes expire after 30 minutes for your security.</Text>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/screens/LoginScreen.tsx
```typescript
// src/features/auth/screens/LoginScreen.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { BrandHeader } from '../components/BrandHeader';
import { SocialButton } from '../components/SocialButton';
import { useLogin } from '../hooks/useLogin';
import { ROUTES } from '../../../constants/routes';

export default function LoginScreen() {
  const { email, setEmail, password, setPassword, isLoading, handleLogin } = useLogin();
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Welcome Back" subtitle="Sign in to your HouseOps account" showBack={false} />
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          <View className="flex-row justify-between items-center mb-8 mt-2">
            <Pressable className="flex-row items-center"><View className="w-5 h-5 rounded-md border-2 border-border bg-white mr-2" /><Text className="text-text-secondary text-sm">Remember me</Text></Pressable>
            <Pressable onPress={() => router.push(ROUTES.AUTH.FORGOT_PASSWORD)}><Text className="text-primary-light font-semibold text-sm">Forgot Password?</Text></Pressable>
          </View>
          <Button title="Sign In to HouseOps" onPress={handleLogin} loading={isLoading} />
          <View className="flex-row items-center my-6"><View className="flex-1 h-px bg-border" /><Text className="mx-4 text-text-muted text-sm">or continue with</Text><View className="flex-1 h-px bg-border" /></View>
          <SocialButton title="Continue with Google" iconName="logo-google" onPress={() => {}} />
        </AuthWrapperContainer>
        <View className="mt-6">
          <Pressable onPress={() => router.push(ROUTES.AUTH.SIGN_UP)} className="items-center">
            <Text className="text-text-secondary text-sm">Don't have an account? <Text className="text-primary-light font-bold">Create Account</Text></Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/screens/SignUpScreen.tsx
```typescript
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { BrandHeader } from '../components/BrandHeader';
import { useSignUp } from '../hooks/useSignUp';
import { ROUTES } from '../../../constants/routes';

export default function SignUpScreen() {
  const { fullName, setFullName, email, setEmail, phone, setPhone, password, setPassword, confirmPassword, setConfirmPassword, acceptedTerms, setAcceptedTerms, isLoading, handleSignUp } = useSignUp();

  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center items-center py-10">
        <BrandHeader />
        <AuthWrapperContainer>
          <AuthHeader title="Create Account" subtitle="Join HouseOps to simplify your PCS move" showBack />
          
          <Input label="Full Name" value={fullName} onChangeText={setFullName} placeholder="John Doe" />
          <Input label="Email Address" value={email} onChangeText={setEmail} placeholder="your@email.com" keyboardType="email-address" />
          <Input label="Phone Number" value={phone} onChangeText={setPhone} placeholder="(555) 555-5555" keyboardType="phone-pad" />
          <Input label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
          <Input label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} placeholder="••••••••" secureTextEntry />

          <Pressable onPress={() => setAcceptedTerms(!acceptedTerms)} className="flex-row items-center mb-6 mt-2">
            <View className={`w-5 h-5 rounded-md border-2 mr-2 items-center justify-center ${acceptedTerms ? 'bg-primary border-primary' : 'border-border bg-white'}`}>
              {acceptedTerms && <Text className="text-white text-xs font-bold">✓</Text>}
            </View>
            <Text className="text-text-secondary text-sm flex-1">I agree to the Terms of Service and Privacy Policy</Text>
          </Pressable>

          <Button title="Create Account" onPress={handleSignUp} loading={isLoading} />
        </AuthWrapperContainer>

        <View className="mt-6">
          <Pressable onPress={() => router.push(ROUTES.AUTH.LOGIN)} className="items-center">
            <Text className="text-text-secondary text-sm">
              Already have an account?{' '}
              <Text className="text-primary-light font-bold">Sign In</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/screens/VerifyOtpScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { AuthHeader } from '../components/AuthHeader';
import { useVerifyOtp } from '../hooks/useVerifyOtp';

export default function VerifyOtpScreen() {
  const { otp, setOtp, isLoading, handleVerify } = useVerifyOtp();
  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <AuthHeader title="Verify Code" subtitle="Enter the 6-digit code sent to your email." showBack />
        <AuthWrapperContainer>
          <Input label="Verification Code" value={otp} onChangeText={setOtp} placeholder="123456" keyboardType="numeric" maxLength={6} />
          <Button title="Verify Code" onPress={handleVerify} loading={isLoading} />
        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/auth/types/auth.types.ts
```typescript
// src/features/auth/types/auth.types.ts
export interface LoginFormValues { email: string; password: string; rememberMe?: boolean; }
export interface SignUpFormValues { fullName: string; email: string; phone: string; password: string; confirmPassword: string; acceptedTerms: boolean; optInUpdates?: boolean; }
export interface ForgotPasswordFormValues { email: string; }
export interface ResetPasswordFormValues { otp: string; newPassword: string; confirmPassword: string; }
export interface AuthServiceResponse { success: boolean; token?: string; user?: { id: string; name: string; email: string; role: 'military_family' | 'landlord' | 'base_partner'; }; message?: string; }
```

## File: src/features/home/components/GreetingHeader.tsx
```typescript
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { Avatar } from '../../../shared/components/ui/Avatar';

export const GreetingHeader = () => {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] ?? 'There';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View className="flex-row justify-between items-center pt-2 px-5 pb-4 w-full">
      <View className="flex-1 mr-4">
        <Text className="text-[#0D1B2E] text-[26px] font-bold leading-[32px]">
          {getGreeting()}, {firstName} 👋
        </Text>
        <Text className="text-[#6A7282] text-[13px] font-normal leading-[20px] mt-1">
          Ready for your next PCS move?
        </Text>
      </View>

      <View className="flex-row items-center gap-3">
        <Pressable
          className="w-11 h-11 rounded-2xl bg-white/80 border-[1.17px] border-white/90 items-center justify-center relative"
          onPress={() => router.push(ROUTES.MILITARY.NOTIFICATIONS)}
          style={{ shadowColor: '#163B73', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
        >
          <Ionicons name="notifications-outline" size={22} color="#163B73" />
          <View className="absolute top-2 right-2 w-2 h-2 bg-[#FB2C36] rounded-full border border-white" />
        </Pressable>

        <Pressable
          onPress={() => router.push(ROUTES.MILITARY.PROFILE)}
          style={{ shadowColor: '#163B73', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 }}
        >
          <Avatar name={user?.name} uri={user?.avatarUrl} size={44} />
        </Pressable>
      </View>
    </View>
  );
};
```

## File: src/features/home/components/QuickActions.tsx
```typescript
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/dashboardData';
import { SectionHeader } from '../../../shared/components/layout/SectionHeader';
import { IoniconName } from '../types/home.types';

const ActionButton = ({
  title,
  icon,
  gradient,
  isYellow,
  route,
}: {
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  isYellow?: boolean;
  route?: string;
}) => (
  <Pressable
    className="items-center"
    style={{ width: '30%' }}
    onPress={() => route && router.push(route as any)}
  >
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="w-14 h-14 rounded-2xl items-center justify-center mb-2"
    >
      <Ionicons name={icon} size={24} color={isYellow ? '#163B73' : '#FFFFFF'} />
    </LinearGradient>
    <Text className="text-xs font-medium text-text-secondary text-center" numberOfLines={2}>
      {title}
    </Text>
  </Pressable>
);

export const QuickActions = () => (
  <View className="mb-6">
    <SectionHeader title="Quick Actions" />
    <View className="flex-row flex-wrap gap-y-4 px-5" style={{ justifyContent: 'space-between' }}>
      {QUICK_ACTIONS.map((action) => (
        <ActionButton key={action.id} {...action} />
      ))}
    </View>
  </View>
);
```

## File: src/features/home/constants/dashboardData.ts
```typescript
import { QuickAction, Property, Message, Reminder, ChecklistItem } from '../types/home.types';
import { ROUTES } from '../../../constants/routes';

export const QUICK_ACTIONS: QuickAction[] = [
  { id: '1', title: 'Find Housing', icon: 'home-outline', gradient: ['#163B73', '#275DAD'], route: ROUTES.MILITARY.PROPERTIES },
  { id: '2', title: 'BAH Calculator', icon: 'calculator-outline', gradient: ['#275DAD', '#275DAD'] },
  { id: '3', title: 'Utilities', icon: 'flash-outline', gradient: ['#1E4D8C', '#275DAD'], route: ROUTES.MILITARY.UTILITIES },
  { id: '4', title: 'Spouse Jobs', icon: 'briefcase-outline', gradient: ['#0F2D5A', '#275DAD'], route: ROUTES.MILITARY.JOBS },
  { id: '5', title: 'Nearby Resources', icon: 'map-outline', gradient: ['#1A4480', '#275DAD'], route: ROUTES.MILITARY.RESOURCES },
  { id: '6', title: 'AI Assistant', icon: 'sparkles-outline', gradient: ['#F4C542', '#F8D97A'], isYellow: true, route: ROUTES.MILITARY.AI },
];

export const FEATURED_PROPERTIES: Property[] = [
  { id: '1', name: 'Lakewood Heights', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80', price: '$2,450', location: 'Fort Sam Houston, TX', beds: '3 bd', baths: '2 ba', distance: '1.2 mi', verified: true },
  { id: '2', name: 'Stonegate Manor', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80', price: '$1,980', location: 'Joint Base SA, TX', beds: '4 bd', baths: '2 ba', distance: '2.4 mi', verified: true },
  { id: '3', name: 'Presidio Park Villas', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80', price: '$2,750', location: 'Randolph AFB, TX', beds: '3 bd', baths: '3 ba', distance: '3.1 mi', verified: false },
];

export const RECENT_MESSAGES: Message[] = [
  { id: '1', sender: 'Sarah Johnson', message: 'Yes, the unit is available from August 1st. Would you like to schedule a tour?', time: '2m ago', initials: 'SJ', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80', unreadCount: 3 },
  { id: '2', sender: 'Base Housing Office', message: 'Your application #4521 has been approved.', time: '1h ago', initials: 'BH' },
];

export const UPCOMING_REMINDERS: Reminder[] = [
  { id: '1', title: 'Electricity Setup', date: 'Tomorrow', dotColor: '#EF4444', textColor: '#EF4444' },
  { id: '2', title: 'School Registration', date: 'Friday', dotColor: '#F59E0B', textColor: '#F59E0B' },
  { id: '3', title: 'Storage Reservation', date: 'Next Week', dotColor: '#10B981', textColor: '#10B981' },
];

export const MOVING_CHECKLIST: ChecklistItem[] = [
  { id: '1', title: 'Submit housing application', completed: true, category: 'Housing' },
  { id: '2', title: 'Book moving truck', completed: true, category: 'Moving' },
  { id: '3', title: 'Forward mail to new address', completed: false, category: 'Admin' },
  { id: '4', title: 'Set up electricity', completed: false, category: 'Utilities' },
  { id: '5', title: 'Enroll children in school', completed: false, category: 'Education' },
];
```

## File: src/features/home/screens/HomeScreen.tsx
```typescript
import React from 'react';
import { ScrollView, View } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { GreetingHeader } from '../components/GreetingHeader';
import { QuickActions } from '../components/QuickActions';

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <GreetingHeader />
        <QuickActions />
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}
```

## File: src/features/home/types/home.types.ts
```typescript
import { Ionicons } from '@expo/vector-icons';

export type IoniconName = keyof typeof Ionicons.glyphMap;

export interface QuickAction {
  id: string;
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  isYellow?: boolean;
  route?: string;
}

export interface Property {
  id: string;
  name: string;
  image?: string;
  price: string;
  location: string;
  beds: string;
  baths: string;
  distance: string;
  verified?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  message: string;
  time: string;
  initials?: string;
  avatar?: string;
  unreadCount?: number;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  dotColor: string;
  textColor: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}
```

## File: src/features/messaging/screens/MessagesListScreen.tsx
```typescript
export default function MessagesListScreen() { return null; }
```

## File: src/features/notifications/components/NotificationCard.tsx
```typescript
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Notification } from '../types/notification.types';

interface NotificationCardProps {
  notification: Notification;
  onPress?: () => void;
}

export const NotificationCard = ({ notification, onPress }: NotificationCardProps) => (
  <Pressable
    onPress={onPress}
    className={`flex-row items-start gap-3 p-4 rounded-2xl mb-2 border ${
      notification.isNew ? 'bg-primary/5 border-primary/20' : 'bg-surface border-border'
    }`}
  >
    <View className="w-10 h-10 rounded-full bg-surfaceAlt items-center justify-center">
      <Text style={{ fontSize: 20 }}>{notification.icon}</Text>
    </View>
    <View className="flex-1">
      <View className="flex-row items-center justify-between mb-0.5">
        <Text className="text-sm font-bold text-text-primary flex-1 mr-2" numberOfLines={1}>
          {notification.title}
        </Text>
        <Text className="text-xs text-text-muted">{notification.time}</Text>
      </View>
      <Text className="text-sm text-text-secondary leading-5" numberOfLines={2}>
        {notification.description}
      </Text>
    </View>
    {notification.isNew && <View className="w-2 h-2 rounded-full bg-primary mt-1" />}
  </Pressable>
);
```

## File: src/features/notifications/components/NotificationSection.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { NotificationCard } from './NotificationCard';
import { NotificationSection as SectionType } from '../types/notification.types';

export const NotificationSection = ({ section }: { section: SectionType }) => (
  <View className="mb-4">
    <Text className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 px-1">
      {section.title}
    </Text>
    {section.data.map((notification) => (
      <NotificationCard key={notification.id} notification={notification} />
    ))}
  </View>
);
```

## File: src/features/notifications/screens/NotificationsScreen.tsx
```typescript
import React from 'react';
import { ScrollView } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { NotificationSection } from '../components/NotificationSection';
import { NotificationSection as SectionType } from '../types/notification.types';

// Mock Data for now
const mockData: SectionType[] = [
  {
    title: 'Today',
    data: [
      { id: '1', icon: '💬', title: 'Your landlord replied', description: 'Sarah replied to your inquiry about the Lakewood unit.', time: '2m ago', isNew: true },
      { id: '2', icon: '✅', title: 'Property Verified', description: 'Stonegate Manor has been officially verified by HouseOps.', time: '1h ago', isNew: true },
    ]
  },
  {
    title: 'Yesterday',
    data: [
      { id: '3', icon: '🏠', title: 'New Listing Alert', description: 'A new 4BR home near Fort Sam Houston matches your criteria.', time: 'Yesterday', isNew: false },
    ]
  }
];

export default function NotificationsScreen() {
  return (
    <ScreenWrapper scrollable>
      <ScrollView showsVerticalScrollIndicator={false} className="px-5 pt-4">
        {mockData.map((section) => (
          <NotificationSection key={section.title} section={section} />
        ))}
      </ScrollView>
    </ScreenWrapper>
  );
}
```

## File: src/features/notifications/types/notification.types.ts
```typescript
export interface Notification {
  id: string;
  icon: string;
  title: string;
  description: string;
  time: string;
  isNew: boolean;
  type?: string;
}

export interface NotificationSection {
  title: string;
  data: Notification[];
}
```

## File: src/features/onboarding/screens/LocationInfoScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { AuthHeader } from '../../../features/auth/components/AuthHeader';
import { Input } from '../../../shared/components/ui/Input';
import { Button } from '../../../shared/components/ui/Button';
import { useLocationInfo } from '../hooks/useLocationInfo';

export default function LocationInfoScreen() {
  const { currentCity, setCurrentCity, destinationCity, setDestinationCity, isLoading, handleContinue } = useLocationInfo();

  return (
    <ScreenWrapper scrollable keyboardAware padding={24}>
      <View className="flex-1 justify-center py-10">
        <Text className="text-base font-bold text-primary-light uppercase tracking-wider mb-4">Step 2 of 2</Text>
        <AuthHeader title="Moving Details" subtitle="Where are you coming from and where are you going?" />
        
        <Input label="Current Location" value={currentCity} onChangeText={setCurrentCity} placeholder="Enter current city" />
        <Input label="Moving To" value={destinationCity} onChangeText={setDestinationCity} placeholder="Enter destination city" />
        
        <View className="mt-6">
          <Button title="Finish Setup" onPress={handleContinue} loading={isLoading} />
        </View>
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/onboarding/screens/RoleSelectionScreen.tsx
```typescript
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
```

## File: src/features/onboarding/screens/WelcomeScreen.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { router } from 'expo-router';
import { ROUTES } from '../../../constants/routes';

export default function WelcomeScreen() {
  return (
    <ScreenWrapper padding={24}>
      <View className="flex-1 justify-center items-center">
        <Text className="text-2xl font-bold text-text-primary mb-4">Welcome to HouseOps!</Text>
        <Button title="Get Started" onPress={() => router.push(ROUTES.ONBOARDING.ROLE_SELECTION)} />
      </View>
    </ScreenWrapper>
  );
}
```

## File: src/features/onboarding/types/onboarding.types.ts
```typescript
import { Ionicons } from '@expo/vector-icons';

export type UserRole = 'military_family' | 'landlord' | 'base_partner';

export interface Role {
  id: UserRole;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
}
```

## File: src/features/profile/screens/ProfileScreen.tsx
```typescript
export default function ProfileScreen() { return null; }
```

## File: src/features/properties/screens/PropertyListScreen.tsx
```typescript
export default function PropertyListScreen() { return null; }
```

## File: src/providers/AppProviders.tsx
```typescript
// src/providers/AppProviders.tsx
import React, { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../shared/context/AuthContext';
import { MovePlanProvider } from '../shared/context/MovePlanContext';

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <MovePlanProvider>
          {children}
        </MovePlanProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
};
```

## File: src/shared/components/layout/ScreenWrapper.tsx
```typescript
// src/shared/components/layout/ScreenWrapper.tsx
import React from 'react';
import { ImageBackground, StatusBar, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Toaster } from '../ui/Toast/Toaster';

interface ScreenWrapperProps { children: React.ReactNode; scrollable?: boolean; keyboardAware?: boolean; padding?: number; paddingHorizontal?: number; className?: string; statusBarStyle?: 'dark-content' | 'light-content'; }
export const ScreenWrapper = ({ children, scrollable = false, keyboardAware = false, padding, paddingHorizontal = 20, className = '', statusBarStyle = 'dark-content' }: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();
  const content = scrollable ? (
    <ScrollView className="flex-1" contentContainerStyle={{ paddingTop: insets.top + (padding ?? 0), paddingBottom: insets.bottom + 24, paddingHorizontal, flexGrow: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">{children}</ScrollView>
  ) : (
    <View className={`flex-1 ${className}`} style={{ paddingTop: insets.top, paddingBottom: insets.bottom, padding, paddingHorizontal }}>{children}</View>
  );

  const wrappedContent = keyboardAware ? (<KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>{content}</KeyboardAvoidingView>) : content;

  return (
    <ImageBackground source={require('@/assets/bg.png')} resizeMode="cover" className="flex-1">
      <StatusBar translucent backgroundColor="transparent" barStyle={statusBarStyle} />
      {wrappedContent}
      <Toaster />
    </ImageBackground>
  );
};
```

## File: src/shared/components/layout/SectionHeader.tsx
```typescript
// src/shared/components/layout/SectionHeader.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';

interface SectionHeaderProps { title: string; actionLabel?: string; onAction?: () => void; }
export const SectionHeader = ({ title, actionLabel, onAction }: SectionHeaderProps) => (
  <View className="flex-row justify-between items-center mb-3 px-5">
    <Text className="text-lg font-bold text-text-primary">{title}</Text>
    {actionLabel && onAction && <Pressable onPress={onAction}><Text className="text-sm font-semibold text-primary-light">{actionLabel}</Text></Pressable>}
  </View>
);
```

## File: src/shared/components/ui/Avatar/Avatar.tsx
```typescript
// src/shared/components/ui/Avatar/Avatar.tsx
import React from 'react';
import { View, Text, Image } from 'react-native';
import { getInitials } from '../../../utils/formatters';

interface AvatarProps { name?: string; uri?: string; size?: number; }
export const Avatar = ({ name = '', uri, size = 44 }: AvatarProps) => {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 4 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 4, backgroundColor: '#275DAD', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.35 }}>{getInitials(name)}</Text>
    </View>
  );
};
```

## File: src/shared/components/ui/Avatar/index.ts
```typescript
export { Avatar } from './Avatar';
```

## File: src/shared/components/ui/Button/Button.tsx
```typescript
// src/shared/components/ui/Button/Button.tsx
import React from 'react';
import { Pressable, Text, ActivityIndicator, View, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  gradientColors?: readonly [string, string, ...string[]];
}

const SIZE_STYLES: Record<NonNullable<ButtonProps['size']>, ViewStyle> = {
  sm: { height: 40, borderRadius: 12 }, md: { height: 52, borderRadius: 16 }, lg: { height: 56, borderRadius: 18 },
};
const SIZE_TEXT: Record<NonNullable<ButtonProps['size']>, number> = { sm: 14, md: 16, lg: 18 };

export const Button = ({ title, onPress, variant = 'primary', size = 'lg', loading = false, disabled = false, icon, iconPosition = 'left', className = '', style, textStyle, gradientColors = ['#163B73', '#275DAD'] }: ButtonProps) => {
  const isDisabled = disabled || loading;
  const sizeStyle = SIZE_STYLES[size];
  const fontSize = SIZE_TEXT[size];
  const baseLayout: ViewStyle = { ...sizeStyle, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 8, ...style };

  const renderContent = () => {
    if (loading) return <ActivityIndicator color={variant === 'primary' ? '#fff' : '#163B73'} size="small" />;
    return (
      <>
        {icon && iconPosition === 'left' && icon}
        <Text style={[{ fontSize, fontWeight: '700', color: variant === 'primary' ? '#FFFFFF' : variant === 'destructive' ? '#EF4444' : '#163B73' }, textStyle]}>{title}</Text>
        {icon && iconPosition === 'right' && icon}
      </>
    );
  };

  if (variant === 'primary') {
    return (
      <Pressable onPress={onPress} disabled={isDisabled} className={`w-full ${className}`} style={{ opacity: isDisabled ? 0.6 : 1, shadowColor: '#163B73', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 8 }}>
        <LinearGradient colors={gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={baseLayout}>{renderContent()}</LinearGradient>
      </Pressable>
    );
  }
  if (variant === 'secondary') {
    return (<Pressable onPress={onPress} disabled={isDisabled} className={`w-full ${className}`} style={[baseLayout, { opacity: isDisabled ? 0.6 : 1, backgroundColor: '#EEF4FF', borderWidth: 1.5, borderColor: '#275DAD' }]}>{renderContent()}</Pressable>);
  }
  if (variant === 'ghost') {
    return (<Pressable onPress={onPress} disabled={isDisabled} className={`w-full ${className}`} style={[baseLayout, { opacity: isDisabled ? 0.6 : 1 }]}>{renderContent()}</Pressable>);
  }
  return (<Pressable onPress={onPress} disabled={isDisabled} className={`w-full ${className}`} style={[baseLayout, { opacity: isDisabled ? 0.6 : 1, backgroundColor: '#FEE2E2', borderWidth: 1.5, borderColor: '#EF4444' }]}>{renderContent()}</Pressable>);
};
```

## File: src/shared/components/ui/Button/index.ts
```typescript
export { Button } from './Button';
export type { ButtonProps } from './Button';
```

## File: src/shared/components/ui/EmptyState/EmptyState.tsx
```typescript
// src/shared/components/ui/EmptyState/EmptyState.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../Button';

interface EmptyStateProps { icon?: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string; actionLabel?: string; onAction?: () => void; }
export const EmptyState = ({ icon = 'search-outline', title, subtitle, actionLabel, onAction }: EmptyStateProps) => {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-5"><Ionicons name={icon} size={36} color="#163B73" /></View>
      <Text className="text-xl font-bold text-text-primary text-center mb-2">{title}</Text>
      {subtitle && <Text className="text-base text-text-secondary text-center leading-6">{subtitle}</Text>}
      {actionLabel && onAction && <View className="mt-6 w-48"><Button title={actionLabel} onPress={onAction} size="md" /></View>}
    </View>
  );
};
```

## File: src/shared/components/ui/EmptyState/index.ts
```typescript
export {EmptyState} from './EmptyState';
```

## File: src/shared/components/ui/Input/index.ts
```typescript
export { Input } from './Input';
export type { InputProps } from './Input';
```

## File: src/shared/components/ui/Input/Input.tsx
```typescript
// src/shared/components/ui/Input/Input.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface InputProps {
  label: string; value: string; onChangeText: (text: string) => void; placeholder?: string;
  secureTextEntry?: boolean; keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
  error?: string; hint?: string; disabled?: boolean; className?: string;
  iconName?: keyof typeof Ionicons.glyphMap; rightElement?: React.ReactNode;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'; maxLength?: number;
}

const getAutoIcon = (label: string, keyboardType: string, isPassword: boolean): keyof typeof Ionicons.glyphMap | null => {
  const l = label.toLowerCase();
  if (l.includes('name')) return 'person-outline';
  if (l.includes('phone') || keyboardType === 'phone-pad') return 'call-outline';
  if (l.includes('email') || keyboardType === 'email-address') return 'mail-outline';
  if (isPassword || l.includes('password')) return 'lock-closed-outline';
  return null;
};

export const Input = ({ label, value, onChangeText, placeholder, secureTextEntry = false, keyboardType = 'default', error, hint, disabled = false, className = '', iconName, rightElement, autoCapitalize = 'none', maxLength }: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const leftIcon = iconName ?? getAutoIcon(label, keyboardType, secureTextEntry);
  const isPasswordField = secureTextEntry;

  return (
    <View className={`mb-4 w-full ${className}`}>
      {label && <Text className="text-base font-semibold text-text-primary mb-2">{label}</Text>}
      <View className={['flex-row items-center w-full bg-card px-4 h-14 gap-3', 'rounded-2xl border-[1.18px]', error ? 'border-error bg-red-50' : isFocused ? 'border-primary-light' : 'border-border', disabled ? 'opacity-50' : ''].join(' ')}>
        {leftIcon && <Ionicons name={leftIcon} size={20} color={error ? '#EF4444' : isFocused ? '#275DAD' : '#99A1AF'} />}
        <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#99A1AF" secureTextEntry={isPasswordField && !showPassword} keyboardType={keyboardType} autoCapitalize={autoCapitalize} editable={!disabled} maxLength={maxLength} onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} className="flex-1 text-base text-text-primary" />
        {isPasswordField && (<Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}><Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={20} color="#99A1AF" /></Pressable>)}
        {rightElement && !isPasswordField && rightElement}
      </View>
      {error && <Text className="text-error text-sm mt-1.5 ml-1">{error}</Text>}
      {hint && !error && <Text className="text-text-muted text-sm mt-1.5 ml-1">{hint}</Text>}
    </View>
  );
};
```

## File: src/shared/components/ui/Toast/index.ts
```typescript
export { Toaster } from './Toaster';
```

## File: src/shared/components/ui/Toast/Toaster.tsx
```typescript
// src/shared/components/ui/Toast/Toaster.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { toastEmitter, ToastData } from '../../../utils/toast';

const TOAST_ICONS: Record<ToastData['type'], keyof typeof Ionicons.glyphMap> = { success: 'checkmark-circle', error: 'close-circle', info: 'information-circle', warning: 'warning' };
const TOAST_COLORS: Record<ToastData['type'], string> = { success: '#10B981', error: '#EF4444', info: '#3B82F6', warning: '#F59E0B' };

const ToastItem = ({ toast, onDismiss }: { toast: ToastData; onDismiss: () => void }) => {
  const translateY = useSharedValue(-80);
  const opacity = useSharedValue(0);
  useEffect(() => { translateY.value = withSpring(0, { damping: 15 }); opacity.value = withTiming(1, { duration: 200 }); }, []);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }], opacity: opacity.value }));
  const iconColor = TOAST_COLORS[toast.type];

  return (
    <Animated.View style={[animStyle as object, { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 6, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 8, flexDirection: 'row', alignItems: 'flex-start', gap: 12 }]}>
      <Ionicons name={TOAST_ICONS[toast.type]} size={22} color={iconColor} />
      <View className="flex-1">
        <Text style={{ fontWeight: '700', fontSize: 14, color: '#0D1B2E' }}>{toast.title}</Text>
        {toast.message && <Text style={{ fontSize: 13, color: '#6A7282', marginTop: 2 }}>{toast.message}</Text>}
      </View>
      <Pressable onPress={onDismiss} hitSlop={8}><Ionicons name="close" size={18} color="#99A1AF" /></Pressable>
    </Animated.View>
  );
};

export const Toaster = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const insets = useSafeAreaInsets();
  useEffect(() => { const unsub = toastEmitter.subscribe(setToasts); return unsub; }, []);
  if (toasts.length === 0) return null;
  return (
    <View style={{ position: 'absolute', top: insets.top + 8, left: 16, right: 16, zIndex: 9999 }} pointerEvents="box-none">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} onDismiss={() => toastEmitter.dismiss(t.id)} />)}
    </View>
  );
};
```

## File: src/shared/context/AuthContext.tsx
```typescript
// src/shared/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../constants/storageKeys';
import { User, AuthState } from '../../types';

interface AuthContextType extends AuthState { login: (user: User, token: string) => Promise<void>; logout: () => Promise<void>; isReady: boolean; }
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN), AsyncStorage.getItem('houseops_user')]);
        if (storedToken && storedUser) { setToken(storedToken); setUser(JSON.parse(storedUser)); }
      } catch {} finally { setIsReady(true); }
    })();
  }, []);

  const login = async (newUser: User, newToken: string) => {
    setIsLoading(true);
    try {
      await Promise.all([AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, newToken), AsyncStorage.setItem('houseops_user', JSON.stringify(newUser))]);
      setUser(newUser); setToken(newToken);
    } finally { setIsLoading(false); }
  };
  const logout = async () => {
    await Promise.all([AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN), AsyncStorage.removeItem('houseops_user')]);
    setUser(null); setToken(null);
  };

  return <AuthContext.Provider value={{ user, token, isAuthenticated: !!token && !!user, isLoading, isReady, login, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = (): AuthContextType => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used within AuthProvider'); return ctx; };
```

## File: src/shared/hooks/useDebounce.ts
```typescript
// src/shared/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delayMs = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debouncedValue;
}
```

## File: src/shared/theme/spacing.ts
```typescript
// src/shared/theme/spacing.ts
export const spacing = {
  0: 0, 0.5: 2, 1: 4, 1.5: 6, 2: 8, 2.5: 10, 3: 12, 3.5: 14, 4: 16, 5: 20, 6: 24, 7: 28, 8: 32, 9: 36, 10: 40, 11: 44, 12: 48, 14: 56, 16: 64, 20: 80, 24: 96,
} as const;
```

## File: src/shared/theme/typography.ts
```typescript
// src/shared/theme/typography.ts
export const typography = {
  fontFamily: { regular: 'System', medium: 'System', semiBold: 'System', bold: 'System' },
  fontSize: { xs: 11, sm: 13, base: 15, md: 17, lg: 19, xl: 22, '2xl': 26, '3xl': 30, '4xl': 36 },
  lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.75 },
  fontWeight: { normal: '400' as const, medium: '500' as const, semiBold: '600' as const, bold: '700' as const, extraBold: '800' as const },
} as const;
```

## File: src/shared/utils/formatters.ts
```typescript
// src/shared/utils/formatters.ts
export const formatCurrency = (amount: number, currency = 'USD'): string => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
export const formatDistance = (miles: number): string => miles < 1 ? `${(miles * 5280).toFixed(0)} ft` : `${miles.toFixed(1)} mi`;
export const formatRelativeTime = (date: Date | string): string => {
  const d = new Date(date); const now = new Date(); const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'just now'; if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60); if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24); if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  return phone;
};
export const getInitials = (name: string): string => name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
```

## File: src/types/index.ts
```typescript
// src/types/index.ts
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'military_family' | 'landlord' | 'base_partner';
  avatarUrl?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

## File: babel.config.js
```javascript
module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
    ],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@": "./src",
          },
        },
      ],
      "react-native-reanimated/plugin", // MUST be last
    ],
  };
};
```

## File: global.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## File: src/assets/illustrations/houseops_logo.svg
```xml
<svg width="168" height="168" viewBox="0 0 168 168" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<rect width="168" height="168" fill="url(#pattern0_2011_35)"/>
<defs>
<pattern id="pattern0_2011_35" patternContentUnits="objectBoundingBox" width="1" height="1">
<use xlink:href="#image0_2011_35" transform="scale(0.000797448)"/>
</pattern>
<image id="image0_2011_35" width="1254" height="1254" preserveAspectRatio="none" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABOYAAATmCAYAAACF/K4qAAAACXBIWXMAAAsTAAALEwEAmpwYAAEAAElEQVR4Xuz9d5Qk130ffH9/t0LnyTnPbMQiECAYhUgwU0wiRYoSGESKlCzJspzlxz7PeX2e89qP7fc4SJYVSYlBpERZFsUgMYNEYgSIjM0zOznHng6V7n3/qO6ZntmE5WJ3Z2a/n4NF91R33e6pru6u+s7v3gsQEREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREe0mqu1Vsn0ZEREREe18PIgjIiIi2qXczjvcod7223OZ1L6l1cLzo5NzT4ez3wu334+IiIiIdiYGc0RERES7UOPBN7cc7G//wPToyd+am5trveHIzU/Yqfo/ODU2/e3lk1+b335/IiIiItp5GMwRERER7SKpvtekbjg4+PaEa//s2JmRN06OnmlD2YNVVxf19vZO1TfUf6/omf80PDr+dDTzPb19fSIiIiLaORjMEREREe1gqvNe0dPfNQDQd9vPHe7rbvvFkTMjvzo/v9zhB4FubGoJLcvC0tKSpb2Slcwk0NPd9VhTU8tnTg5P/uXyqW+weo6IiIhoh2IwR0RERLTDpfpflz4w2P2alPL+6fNHj9/lSyLhRRLalqtSqRSMAL7vG0tpZFJJs3DiWbv9wL6VoYGBv80Xw786NTzxSHniwdL2domIiIjo2mIwR0RERLRDSfvd0tXRPNjb2fiRk8eOfnhxeqYr2dQWBeKYVLZeWbBRKBUR+j4s14JjKejIQ3NjXTh95pSL9TXdfXD/mf6BQ//z5MjU5xeWV2fM3KNm++MQERER0bXBYI6IiIhoB0r2vT51w4Hed+fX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F85ORiuraTwep52d7Vjf2Ii1tdWIqo6Xzl94583Hbrr7XLgxBwDwWvKVBQCA18nxo0dObW1sfDByGR0+dmxnXI9KTHbi5mOHJpdfer5cfuax8S2njl740Hd9x8/u5NFHH3nsqd886KbcvGf+9JMPP/bEuR+76233/dN33P1ND08unRttnj+bVkeRD6+tlhiN4vDhw7GyejifO3v2HUePHPqW+nT79VoAAF4bbswBALxO7rjt9DdfPH/+gVg9HIcPHUnb21sRMSlnnnmyrlMZvePd933p7re//ae++sjTP/30F371y9vPf6ZZzOMgFx//nQtffOix/zgeH/tH7/vgBz556pabN69cODuq69SMx6OyOj6Ux+NxXj/70mrk5gNHDq8eXcwDAIBXjxtzAACvg8O3fqA6euTQ+y9euHT7oWMnmo2Njerc2bMxWl1p4tp6/d5vefdvHzp6+mNffOjxn7/05O9cWJz/ek2e/4PmS7//nz955uzVj95337t+9tZTJy5ePvfSePvSpXJl/WqsrK3lqEZx+fLFD99+y6l7F+cHAODV48YcAMDr4MjhQ0e3t6998OKVy6tHjx7d3NrayjHZHr3z3vsufugvfd/H17fTTzz8xDOf3nzhczuL8349nn/ot5596NFn/8U33XXvxx549wOfO3TyZLp64UJdpVFeu/lU88ILL95//Pjh96/d8e3ODwEAXiNOvAAAXgenTh5/69kzZ+8r1zbi+NFD6dA4jW8+eeypw2ur//rhR5/6yYc//6v/Z+fM58rifDfi0hOfvvB/P/VLv7Szs/Ox+972Tb8SzWbknWvj1ZW0c/Wls6tVyQ+sjOrVxfkAAHh1uDEHAPAaO3L7B9LJEzd/9/ZWc1e1uhJPPfrlw+98x13/44473/K3v/rIE//q4tO/d2VxnlfSo3/0X//42Wee/aHv/p5v/8m0dXlj+8rFtbXxuL700rkHD62OjyxODwDAq2O0OAIAgFfXymhlvL6+8QPPPv7oze96zzc/fOvtd37imedf/JUn/+x/Pb447avl/OOfuvQnOzv/5psfePezzea1v/f5P/j973nxuZUH7n73gw+8+Gj87uL0AAC88tLiCAAAXl3f/KG/9d7zZ577zOrqynMnT9/xj7/62BP/e/3M51+R35J7uQ7d9oF05623vPP2U8f/yXPPPPF37nrHPb/8hYee+OjlZ/9ge3FaAABeWZ6YAwB4jZ04duRdp0/c+5nL69v/8qGHH/vdjbN//Ir+ltzLsXHmj8pjZ+Kr59/6XT/84W978Mzli+feN1oZrUSEG3MAAK8yN+YAAF5jz71w5nN1Vf3x82fOPfF63pSbd+Hp37/2+br6mVM3n7hre2trczEdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGCp/w9C/PwThxAvLgAAAABJRU5ErkJggg=="/>
</defs>
</svg>
```

## File: src/assets/illustrations/illustration_all_in_one.svg
```xml
<svg width="280" height="252" viewBox="0 0 280 252" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_205_242)">
<path d="M259.999 15.9974H19.9999C8.95427 15.9974 0 24.9517 0 35.9973V215.997C0 227.042 8.95427 235.997 19.9999 235.997H259.999C271.045 235.997 279.999 227.042 279.999 215.997V35.9973C279.999 24.9517 271.045 15.9974 259.999 15.9974Z" fill="#EEF4FF"/>
<path d="M165 88.9971H115C103.954 88.9971 94.9996 97.9514 94.9996 108.997V158.997C94.9996 170.043 103.954 178.997 115 178.997H165C176.045 178.997 185 170.043 185 158.997V108.997C185 97.9514 176.045 88.9971 165 88.9971Z" fill="white"/>
<path opacity="0.14" d="M140 140.997C149.388 140.997 157 133.386 157 123.997C157 114.608 149.388 106.997 140 106.997C130.611 106.997 123 114.608 123 123.997C123 133.386 130.611 140.997 140 140.997Z" fill="#275DAD"/>
<path d="M140 108.997C131.7 108.997 125 115.697 125 123.997C125 134.997 140 143.997 140 143.997C140 143.997 155 134.997 155 123.997C155 115.697 148.3 108.997 140 108.997Z" fill="#275DAD"/>
<path d="M140 128.997C142.761 128.997 145 126.758 145 123.997C145 121.236 142.761 118.997 140 118.997C137.238 118.997 135 121.236 135 123.997C135 126.758 137.238 128.997 140 128.997Z" fill="white"/>
<path d="M49 58.9973H29C20.7157 58.9973 14 65.713 14 73.9973V93.9973C14 102.282 20.7157 108.997 29 108.997H49C57.2843 108.997 64 102.282 64 93.9973V73.9973C64 65.713 57.2843 58.9973 49 58.9973Z" fill="white"/>
<path opacity="0.3" d="M38.9999 93.9972C44.5227 93.9972 48.9999 89.52 48.9999 83.9972C48.9999 78.4743 44.5227 73.9972 38.9999 73.9972C33.477 73.9972 28.9999 78.4743 28.9999 83.9972C28.9999 89.52 33.477 93.9972 38.9999 93.9972Z" fill="#FCD34D"/>
<path d="M33.9999 78.9972L38.9999 71.9972L43.9999 78.9972L42.9999 84.9972H34.9999L33.9999 78.9972Z" fill="#F59E0B"/>
<path d="M40.9999 84.9971H36.9999C36.4476 84.9971 35.9999 85.4448 35.9999 85.9971V88.9971C35.9999 89.5494 36.4476 89.9971 36.9999 89.9971H40.9999C41.5522 89.9971 41.9999 89.5494 41.9999 88.9971V85.9971C41.9999 85.4448 41.5522 84.9971 40.9999 84.9971Z" fill="#F59E0B"/>
<path d="M248.999 58.9973H228.999C220.715 58.9973 213.999 65.713 213.999 73.9973V93.9973C213.999 102.282 220.715 108.997 228.999 108.997H248.999C257.284 108.997 263.999 102.282 263.999 93.9973V73.9973C263.999 65.713 257.284 58.9973 248.999 58.9973Z" fill="white"/>
<path opacity="0.55" d="M248.999 81.9972H226.999C225.342 81.9972 223.999 83.3403 223.999 84.9972V97.9972C223.999 99.654 225.342 100.997 226.999 100.997H248.999C250.656 100.997 251.999 99.654 251.999 97.9972V84.9972C251.999 83.3403 250.656 81.9972 248.999 81.9972Z" fill="#163B73"/>
<path d="M221.999 83.9972L238.999 73.9972L255.999 83.9972H221.999Z" fill="#163B73"/>
<path d="M244.999 87.9971H233.999C233.447 87.9971 232.999 88.4448 232.999 88.9971V93.9971C232.999 94.5494 233.447 94.9971 233.999 94.9971H244.999C245.551 94.9971 245.999 94.5494 245.999 93.9971V88.9971C245.999 88.4448 245.551 87.9971 244.999 87.9971Z" fill="white"/>
<path d="M49 143.997H29C20.7157 143.997 14 150.713 14 158.997V178.997C14 187.281 20.7157 193.997 29 193.997H49C57.2843 193.997 64 187.281 64 178.997V158.997C64 150.713 57.2843 143.997 49 143.997Z" fill="white"/>
<path opacity="0.55" d="M48.9999 165.997H28.9999C27.343 165.997 25.9999 167.34 25.9999 168.997V180.997C25.9999 182.654 27.343 183.997 28.9999 183.997H48.9999C50.6567 183.997 51.9999 182.654 51.9999 180.997V168.997C51.9999 167.34 50.6567 165.997 48.9999 165.997Z" fill="#275DAD"/>
<path d="M44.9999 161.997H32.9999C31.8953 161.997 30.9999 162.892 30.9999 163.997V165.997C30.9999 167.101 31.8953 167.997 32.9999 167.997H44.9999C46.1044 167.997 46.9999 167.101 46.9999 165.997V163.997C46.9999 162.892 46.1044 161.997 44.9999 161.997Z" fill="#275DAD"/>
<path d="M25.9999 174.997H51.9999" stroke="white" stroke-width="1.49999"/>
<path d="M248.999 143.997H228.999C220.715 143.997 213.999 150.713 213.999 158.997V178.997C213.999 187.281 220.715 193.997 228.999 193.997H248.999C257.284 193.997 263.999 187.281 263.999 178.997V158.997C263.999 150.713 257.284 143.997 248.999 143.997Z" fill="white"/>
<path opacity="0.18" d="M245.999 162.997H233.999C232.342 162.997 230.999 164.34 230.999 165.997V177.997C230.999 179.654 232.342 180.997 233.999 180.997H245.999C247.656 180.997 248.999 179.654 248.999 177.997V165.997C248.999 164.34 247.656 162.997 245.999 162.997Z" fill="#EF4444"/>
<path opacity="0.8" d="M240.999 165.997H238.999C237.895 165.997 236.999 166.892 236.999 167.997V177.997C236.999 179.101 237.895 179.997 238.999 179.997H240.999C242.104 179.997 242.999 179.101 242.999 177.997V167.997C242.999 166.892 242.104 165.997 240.999 165.997Z" fill="#EF4444"/>
<path opacity="0.8" d="M245.999 170.997H233.999C232.895 170.997 231.999 171.892 231.999 172.997C231.999 174.101 232.895 174.997 233.999 174.997H245.999C247.104 174.997 247.999 174.101 247.999 172.997C247.999 171.892 247.104 170.997 245.999 170.997Z" fill="#EF4444"/>
<path d="M151 31.9973H129C121.268 31.9973 115 38.2654 115 45.9973V61.9973C115 69.7293 121.268 75.9973 129 75.9973H151C158.732 75.9973 165 69.7293 165 61.9973V45.9973C165 38.2654 158.732 31.9973 151 31.9973Z" fill="white"/>
<path d="M153 42.9973H127C125.343 42.9973 124 44.3404 124 45.9973V61.9973C124 63.6541 125.343 64.9973 127 64.9973H153C154.656 64.9973 156 63.6541 156 61.9973V45.9973C156 44.3404 154.656 42.9973 153 42.9973Z" fill="#D1D5DB"/>
<path d="M153 42.9973H127C125.343 42.9973 124 44.3404 124 45.9973V48.9973C124 50.6541 125.343 51.9973 127 51.9973H153C154.656 51.9973 156 50.6541 156 48.9973V45.9973C156 44.3404 154.656 42.9973 153 42.9973Z" fill="#9CA3AF"/>
<path d="M143 56.9973H137C136.447 56.9973 136 57.445 136 57.9973V63.9973C136 64.5495 136.447 64.9973 137 64.9973H143C143.552 64.9973 144 64.5495 144 63.9973V57.9973C144 57.445 143.552 56.9973 143 56.9973Z" fill="#6B7280"/>
<path d="M63.9998 83.9971L94.9998 121.997" stroke="#E5E7EB" stroke-width="1.3" stroke-dasharray="4 3"/>
<path d="M213.999 83.9971L184.999 121.997" stroke="#E5E7EB" stroke-width="1.3" stroke-dasharray="4 3"/>
<path d="M63.9998 168.997L94.9998 153.997" stroke="#E5E7EB" stroke-width="1.3" stroke-dasharray="4 3"/>
<path d="M213.999 168.997L184.999 153.997" stroke="#E5E7EB" stroke-width="1.3" stroke-dasharray="4 3"/>
<path d="M140 75.9972V88.9972" stroke="#E5E7EB" stroke-width="1.3" stroke-dasharray="4 3"/>
<path opacity="0.6" d="M38.9999 125.997C41.209 125.997 42.9999 124.206 42.9999 121.997C42.9999 119.788 41.209 117.997 38.9999 117.997C36.7907 117.997 34.9999 119.788 34.9999 121.997C34.9999 124.206 36.7907 125.997 38.9999 125.997Z" fill="#F4C542"/>
<path opacity="0.6" d="M238.999 125.997C241.208 125.997 242.999 124.206 242.999 121.997C242.999 119.788 241.208 117.997 238.999 117.997C236.79 117.997 234.999 119.788 234.999 121.997C234.999 124.206 236.79 125.997 238.999 125.997Z" fill="#F4C542"/>
</g>
<defs>
<clipPath id="clip0_205_242">
<rect width="279.999" height="251.994" fill="white"/>
</clipPath>
</defs>
</svg>
```

## File: src/assets/illustrations/illustration_landlord.svg
```xml
<svg width="280" height="252" viewBox="0 0 280 252" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_205_48)">
<path d="M259.999 15.9974H19.9999C8.95427 15.9974 0 24.9517 0 35.9973V215.997C0 227.042 8.95427 235.997 19.9999 235.997H259.999C271.045 235.997 279.999 227.042 279.999 215.997V35.9973C279.999 24.9517 271.045 15.9974 259.999 15.9974Z" fill="#EEF4FF"/>
<path opacity="0.55" d="M231.999 79.9973C246.359 79.9973 257.999 68.3568 257.999 53.9973C257.999 39.6379 246.359 27.9973 231.999 27.9973C217.64 27.9973 205.999 39.6379 205.999 53.9973C205.999 68.3568 217.64 79.9973 231.999 79.9973Z" fill="#FCD34D"/>
<path d="M231.999 71.9973C241.94 71.9973 249.999 63.9384 249.999 53.9973C249.999 44.0562 241.94 35.9973 231.999 35.9973C222.058 35.9973 213.999 44.0562 213.999 53.9973C213.999 63.9384 222.058 71.9973 231.999 71.9973Z" fill="#FBBF24"/>
<path d="M214 123.997H65.9998C63.7906 123.997 61.9998 125.788 61.9998 127.997V216.997C61.9998 219.206 63.7906 220.997 65.9998 220.997H214C216.209 220.997 218 219.206 218 216.997V127.997C218 125.788 216.209 123.997 214 123.997Z" fill="white"/>
<path d="M214 123.997H65.9998C63.7906 123.997 61.9998 125.788 61.9998 127.997V216.997C61.9998 219.206 63.7906 220.997 65.9998 220.997H214C216.209 220.997 218 219.206 218 216.997V127.997C218 125.788 216.209 123.997 214 123.997Z" stroke="#E5E7EB" stroke-width="1.49999"/>
<path d="M45.9998 129.997L140 75.9972L234 129.997H45.9998Z" fill="#163B73"/>
<path d="M190.999 85.9971H177.999C176.895 85.9971 175.999 86.8926 175.999 87.9971V111.997C175.999 113.102 176.895 113.997 177.999 113.997H190.999C192.104 113.997 192.999 113.102 192.999 111.997V87.9971C192.999 86.8926 192.104 85.9971 190.999 85.9971Z" fill="#374151"/>
<path opacity="0.55" d="M180.999 84.4972C184.037 84.4972 186.499 82.0348 186.499 78.9972C186.499 75.9596 184.037 73.4972 180.999 73.4972C177.962 73.4972 175.499 75.9596 175.499 78.9972C175.499 82.0348 177.962 84.4972 180.999 84.4972Z" fill="white"/>
<path opacity="0.35" d="M185.999 75.4972C188.485 75.4972 190.499 73.4825 190.499 70.9972C190.499 68.5119 188.485 66.4972 185.999 66.4972C183.514 66.4972 181.499 68.5119 181.499 70.9972C181.499 73.4825 183.514 75.4972 185.999 75.4972Z" fill="white"/>
<path opacity="0.2" d="M182.999 66.4973C184.932 66.4973 186.499 64.9303 186.499 62.9973C186.499 61.0643 184.932 59.4973 182.999 59.4973C181.066 59.4973 179.499 61.0643 179.499 62.9973C179.499 64.9303 181.066 66.4973 182.999 66.4973Z" fill="white"/>
<path opacity="0.82" d="M157 170.997H123C119.686 170.997 117 173.683 117 176.997V214.997C117 218.311 119.686 220.997 123 220.997H157C160.313 220.997 163 218.311 163 214.997V176.997C163 173.683 160.313 170.997 157 170.997Z" fill="#275DAD"/>
<path d="M154 199.997C155.656 199.997 157 198.654 157 196.997C157 195.34 155.656 193.997 154 193.997C152.343 193.997 151 195.34 151 196.997C151 198.654 152.343 199.997 154 199.997Z" fill="#F4C542"/>
<path d="M106 143.997H77.9998C75.7906 143.997 73.9998 145.788 73.9998 147.997V169.997C73.9998 172.206 75.7906 173.997 77.9998 173.997H106C108.209 173.997 110 172.206 110 169.997V147.997C110 145.788 108.209 143.997 106 143.997Z" fill="#BFDBFE"/>
<path d="M91.9996 143.997V173.997" stroke="white" stroke-width="1.49999"/>
<path d="M73.9998 158.997H110" stroke="white" stroke-width="1.49999"/>
<path d="M201.999 143.997H173.999C171.79 143.997 169.999 145.788 169.999 147.997V169.997C169.999 172.206 171.79 173.997 173.999 173.997H201.999C204.209 173.997 205.999 172.206 205.999 169.997V147.997C205.999 145.788 204.209 143.997 201.999 143.997Z" fill="#BFDBFE"/>
<path d="M187.999 143.997V173.997" stroke="white" stroke-width="1.49999"/>
<path d="M169.999 158.997H205.999" stroke="white" stroke-width="1.49999"/>
<path opacity="0.45" d="M279.999 218.997H0V235.997H279.999V218.997Z" fill="#86EFAC"/>
<path d="M223.999 139.997H221.999V172.997H223.999V139.997Z" fill="#6B7280"/>
<path d="M241.999 139.997H223.999V151.997H241.999V139.997Z" fill="#EF4444"/>
<path d="M223.999 142.997H241.999" stroke="white" stroke-width="0.799997"/>
<path d="M223.999 145.997H241.999" stroke="white" stroke-width="0.799997"/>
<path d="M227.999 150.397C228.772 150.397 229.399 149.77 229.399 148.997C229.399 148.224 228.772 147.597 227.999 147.597C227.226 147.597 226.599 148.224 226.599 148.997C226.599 149.77 227.226 150.397 227.999 150.397Z" fill="white"/>
<path d="M232.999 150.397C233.772 150.397 234.399 149.77 234.399 148.997C234.399 148.224 233.772 147.597 232.999 147.597C232.226 147.597 231.599 148.224 231.599 148.997C231.599 149.77 232.226 150.397 232.999 150.397Z" fill="white"/>
<path d="M237.999 150.397C238.772 150.397 239.399 149.77 239.399 148.997C239.399 148.224 238.772 147.597 237.999 147.597C237.226 147.597 236.599 148.224 236.599 148.997C236.599 149.77 237.226 150.397 237.999 150.397Z" fill="white"/>
<path d="M95.9996 212.997C100.97 212.997 105 208.967 105 203.997C105 199.026 100.97 194.997 95.9996 194.997C91.0291 194.997 86.9996 199.026 86.9996 203.997C86.9996 208.967 91.0291 212.997 95.9996 212.997Z" fill="#FBBF24"/>
<path d="M101 212.997H90.9996C89.3428 212.997 87.9996 214.34 87.9996 215.997V223.997C87.9996 225.654 89.3428 226.997 90.9996 226.997H101C102.656 226.997 104 225.654 104 223.997V215.997C104 214.34 102.656 212.997 101 212.997Z" fill="#163B73"/>
<path d="M120 213.997C124.418 213.997 128 210.415 128 205.997C128 201.578 124.418 197.997 120 197.997C115.581 197.997 112 201.578 112 205.997C112 210.415 115.581 213.997 120 213.997Z" fill="#FCA5A5"/>
<path d="M124 213.997H116C114.343 213.997 113 215.34 113 216.997V222.997C113 224.654 114.343 225.997 116 225.997H124C125.656 225.997 127 224.654 127 222.997V216.997C127 215.34 125.656 213.997 124 213.997Z" fill="#EC4899"/>
<path d="M142 215.997C145.313 215.997 148 213.31 148 209.997C148 206.683 145.313 203.997 142 203.997C138.686 203.997 136 206.683 136 209.997C136 213.31 138.686 215.997 142 215.997Z" fill="#FCD34D"/>
<path d="M145 215.997H139C137.895 215.997 137 216.892 137 217.997V223.997C137 225.101 137.895 225.997 139 225.997H145C146.104 225.997 147 225.101 147 223.997V217.997C147 216.892 146.104 215.997 145 215.997Z" fill="#60A5FA"/>
<path d="M61 200.997H33C31.3431 200.997 30 202.34 30 203.997V224.997C30 226.654 31.3431 227.997 33 227.997H61C62.6569 227.997 64 226.654 64 224.997V203.997C64 202.34 62.6569 200.997 61 200.997Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.49999"/>
<path d="M30 211.997H64" stroke="#D97706" stroke-width="1.49999"/>
<path d="M46.9998 200.997V227.997" stroke="#D97706" stroke-width="1.49999"/>
<path d="M199.999 216.997C203.865 216.997 206.999 213.863 206.999 209.997C206.999 206.131 203.865 202.997 199.999 202.997C196.133 202.997 192.999 206.131 192.999 209.997C192.999 213.863 196.133 216.997 199.999 216.997Z" stroke="#F4C542" stroke-width="2.49999"/>
<path opacity="0.4" d="M199.999 212.997C201.656 212.997 202.999 211.654 202.999 209.997C202.999 208.34 201.656 206.997 199.999 206.997C198.342 206.997 196.999 208.34 196.999 209.997C196.999 211.654 198.342 212.997 199.999 212.997Z" fill="#F4C542"/>
<path d="M216.499 207.997H206.499C205.671 207.997 204.999 208.668 204.999 209.497C204.999 210.325 205.671 210.997 206.499 210.997H216.499C217.328 210.997 217.999 210.325 217.999 209.497C217.999 208.668 217.328 207.997 216.499 207.997Z" fill="#F4C542"/>
<path d="M216.999 210.997H215.999C215.447 210.997 214.999 211.444 214.999 211.997V213.997C214.999 214.549 215.447 214.997 215.999 214.997H216.999C217.552 214.997 217.999 214.549 217.999 213.997V211.997C217.999 211.444 217.552 210.997 216.999 210.997Z" fill="#F4C542"/>
<path d="M212.999 210.997H211.999C211.447 210.997 210.999 211.444 210.999 211.997V213.997C210.999 214.549 211.447 214.997 211.999 214.997H212.999C213.552 214.997 213.999 214.549 213.999 213.997V211.997C213.999 211.444 213.552 210.997 212.999 210.997Z" fill="#F4C542"/>
<path opacity="0.14" d="M160 98.9972C167.179 98.9972 173 93.1769 173 85.9972C173 78.8175 167.179 72.9972 160 72.9972C152.82 72.9972 147 78.8175 147 85.9972C147 93.1769 152.82 98.9972 160 98.9972Z" fill="#275DAD"/>
<path d="M160 94.9972C164.97 94.9972 169 90.9678 169 85.9972C169 81.0266 164.97 76.9972 160 76.9972C155.029 76.9972 151 81.0266 151 85.9972C151 90.9678 155.029 94.9972 160 94.9972Z" fill="#275DAD"/>
<path d="M155 85.9972L159 89.9972L166 81.9972" stroke="white" stroke-width="1.99999" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_205_48">
<rect width="279.999" height="251.994" fill="white"/>
</clipPath>
</defs>
</svg>
```

## File: src/assets/illustrations/illustration_trusted.svg
```xml
<svg width="280" height="252" viewBox="0 0 280 252" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_205_155)">
<path d="M259.999 15.9974H19.9999C8.95427 15.9974 0 24.9517 0 35.9973V215.997C0 227.042 8.95427 235.997 19.9999 235.997H259.999C271.045 235.997 279.999 227.042 279.999 215.997V35.9973C279.999 24.9517 271.045 15.9974 259.999 15.9974Z" fill="#EEF4FF"/>
<path opacity="0.09" d="M140 33.9973L200 63.9973V133.997C200 168.997 170 192.997 140 208.997C110 192.997 79.9997 168.997 79.9997 133.997V63.9973L140 33.9973Z" fill="#163B73"/>
<path opacity="0.75" d="M140 43.9973L192 69.9973V129.997C192 161.997 165 183.997 140 198.997C115 183.997 87.9997 161.997 87.9997 129.997V69.9973L140 43.9973Z" fill="white"/>
<path opacity="0.25" d="M140 51.9973L185 74.9973V126.997C185 155.997 160 175.997 140 189.997C120 175.997 94.9997 155.997 94.9997 126.997V74.9973L140 51.9973Z" stroke="#163B73" stroke-width="1.79999"/>
<path opacity="0.13" d="M140 148.997C154.911 148.997 167 136.909 167 121.997C167 107.085 154.911 94.9971 140 94.9971C125.088 94.9971 113 107.085 113 121.997C113 136.909 125.088 148.997 140 148.997Z" fill="#163B73"/>
<path d="M140 142.997C151.598 142.997 161 133.595 161 121.997C161 110.399 151.598 100.997 140 100.997C128.402 100.997 119 110.399 119 121.997C119 133.595 128.402 142.997 140 142.997Z" fill="#275DAD"/>
<path d="M129 121.997L137 129.997L153 113.997" stroke="white" stroke-width="3.49999" stroke-linecap="round" stroke-linejoin="round"/>
<path opacity="0.8" d="M95.9997 163.997C98.7611 163.997 101 161.758 101 158.997C101 156.235 98.7611 153.997 95.9997 153.997C93.2382 153.997 90.9997 156.235 90.9997 158.997C90.9997 161.758 93.2382 163.997 95.9997 163.997Z" fill="#F4C542"/>
<path opacity="0.8" d="M183.999 163.997C186.761 163.997 188.999 161.758 188.999 158.997C188.999 156.235 186.761 153.997 183.999 153.997C181.238 153.997 178.999 156.235 178.999 158.997C178.999 161.758 181.238 163.997 183.999 163.997Z" fill="#F4C542"/>
<path opacity="0.8" d="M140 208.997C142.761 208.997 145 206.758 145 203.997C145 201.235 142.761 198.997 140 198.997C137.238 198.997 135 201.235 135 203.997C135 206.758 137.238 208.997 140 208.997Z" fill="#F4C542"/>
<path d="M49.9999 90.9972H21.9999C20.3431 90.9972 18.9999 92.3403 18.9999 93.9972V112.997C18.9999 114.654 20.3431 115.997 21.9999 115.997H49.9999C51.6568 115.997 52.9999 114.654 52.9999 112.997V93.9972C52.9999 92.3403 51.6568 90.9972 49.9999 90.9972Z" fill="white" stroke="#E5E7EB" stroke-width="1.49999"/>
<path opacity="0.65" d="M14.9999 92.9972L35.9999 78.9972L56.9999 92.9972H14.9999Z" fill="#163B73"/>
<path opacity="0.55" d="M39.9999 103.997H31.9999C30.8954 103.997 29.9999 104.893 29.9999 105.997V113.997C29.9999 115.102 30.8954 115.997 31.9999 115.997H39.9999C41.1045 115.997 41.9999 115.102 41.9999 113.997V105.997C41.9999 104.893 41.1045 103.997 39.9999 103.997Z" fill="#275DAD"/>
<path d="M255.999 84.9972H227.999C226.342 84.9972 224.999 86.3404 224.999 87.9972V106.997C224.999 108.654 226.342 109.997 227.999 109.997H255.999C257.656 109.997 258.999 108.654 258.999 106.997V87.9972C258.999 86.3404 257.656 84.9972 255.999 84.9972Z" fill="white" stroke="#E5E7EB" stroke-width="1.49999"/>
<path opacity="0.65" d="M220.999 86.9972L241.999 72.9972L262.999 86.9972H220.999Z" fill="#163B73"/>
<path opacity="0.55" d="M245.999 97.9972H237.999C236.895 97.9972 235.999 98.8926 235.999 99.9972V107.997C235.999 109.102 236.895 109.997 237.999 109.997H245.999C247.104 109.997 247.999 109.102 247.999 107.997V99.9972C247.999 98.8926 247.104 97.9972 245.999 97.9972Z" fill="#275DAD"/>
<path d="M208.999 69.9973C216.731 69.9973 222.999 63.7293 222.999 55.9973C222.999 48.2653 216.731 41.9973 208.999 41.9973C201.267 41.9973 194.999 48.2653 194.999 55.9973C194.999 63.7293 201.267 69.9973 208.999 69.9973Z" fill="#F4C542"/>
<path d="M202.999 55.9973L206.999 59.9973L214.999 51.9973" stroke="#163B73" stroke-width="2.49999" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_205_155">
<rect width="279.999" height="251.994" fill="white"/>
</clipPath>
</defs>
</svg>
```

## File: src/assets/illustrations/illustration_welcome.svg
```xml
<svg width="393" height="220" viewBox="0 0 393 220" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M333.168 0H59.7821C47.1999 0 37 8.95427 37 19.9999V199.999C37 211.045 47.1999 219.999 59.7821 219.999H333.168C345.75 219.999 355.95 211.045 355.95 199.999V19.9999C355.95 8.95427 345.75 0 333.168 0Z" fill="#EEF4FF"/>
<g clip-path="url(#clip0_255_65)">
<path opacity="0.13" d="M91.1823 123.425H67.011C66.0575 123.425 65.2845 124.103 65.2845 124.94V171.926C65.2845 172.763 66.0575 173.442 67.011 173.442H91.1823C92.1358 173.442 92.9088 172.763 92.9088 171.926V124.94C92.9088 124.103 92.1358 123.425 91.1823 123.425Z" fill="#163B73"/>
<path opacity="0.18" d="M117.08 108.268H98.0883C97.1348 108.268 96.3618 108.947 96.3618 109.784V171.926C96.3618 172.763 97.1348 173.442 98.0883 173.442H117.08C118.034 173.442 118.807 172.763 118.807 171.926V109.784C118.807 108.947 118.034 108.268 117.08 108.268Z" fill="#163B73"/>
<path opacity="0.11" d="M139.525 131.003H123.986C123.033 131.003 122.26 131.682 122.26 132.519V171.926C122.26 172.763 123.033 173.442 123.986 173.442H139.525C140.478 173.442 141.251 172.763 141.251 171.926V132.519C141.251 131.682 140.478 131.003 139.525 131.003Z" fill="#275DAD"/>
<path opacity="0.13" d="M256.928 126.456H236.21C235.256 126.456 234.483 127.135 234.483 127.972V171.926C234.483 172.763 235.256 173.442 236.21 173.442H256.928C257.882 173.442 258.655 172.763 258.655 171.926V127.972C258.655 127.135 257.882 126.456 256.928 126.456Z" fill="#163B73"/>
<path opacity="0.17" d="M281.1 111.299H263.834C262.881 111.299 262.108 111.978 262.108 112.815V171.926C262.108 172.763 262.881 173.442 263.834 173.442H281.1C282.053 173.442 282.826 172.763 282.826 171.926V112.815C282.826 111.978 282.053 111.299 281.1 111.299Z" fill="#275DAD"/>
<path opacity="0.11" d="M306.997 131.003H288.006C287.052 131.003 286.279 131.682 286.279 132.519V171.926C286.279 172.763 287.052 173.442 288.006 173.442H306.997C307.951 173.442 308.724 172.763 308.724 171.926V132.519C308.724 131.682 307.951 131.003 306.997 131.003Z" fill="#163B73"/>
<path opacity="0.88" d="M227.577 111.299H148.157C145.297 111.299 142.978 113.335 142.978 115.846V168.895C142.978 171.406 145.297 173.442 148.157 173.442H227.577C230.438 173.442 232.757 171.406 232.757 168.895V115.846C232.757 113.335 230.438 111.299 227.577 111.299Z" fill="white"/>
<path d="M134.345 117.362L187.867 84.7751L241.39 117.362H134.345Z" fill="#163B73"/>
<path opacity="0.68" d="M199.09 144.644H176.645C173.784 144.644 171.465 146.68 171.465 149.191V168.895C171.465 171.406 173.784 173.442 176.645 173.442H199.09C201.95 173.442 204.269 171.406 204.269 168.895V149.191C204.269 146.68 201.95 144.644 199.09 144.644Z" fill="#275DAD"/>
<path d="M196.5 161.317C197.93 161.317 199.09 160.299 199.09 159.043C199.09 157.787 197.93 156.77 196.5 156.77C195.07 156.77 193.91 157.787 193.91 159.043C193.91 160.299 195.07 161.317 196.5 161.317Z" fill="#F4C542"/>
<path opacity="0.8" d="M170.602 122.667H153.337C151.43 122.667 149.884 124.024 149.884 125.698V136.308C149.884 137.982 151.43 139.339 153.337 139.339H170.602C172.509 139.339 174.055 137.982 174.055 136.308V125.698C174.055 124.024 172.509 122.667 170.602 122.667Z" fill="#BFDBFE"/>
<path opacity="0.8" d="M222.398 122.667H205.133C203.226 122.667 201.68 124.024 201.68 125.698V136.308C201.68 137.982 203.226 139.339 205.133 139.339H222.398C224.305 139.339 225.851 137.982 225.851 136.308V125.698C225.851 124.024 224.305 122.667 222.398 122.667Z" fill="#BFDBFE"/>
<path opacity="0.7" d="M92.9088 56.7351C93.8623 56.7351 94.6353 56.0565 94.6353 55.2194C94.6353 54.3823 93.8623 53.7037 92.9088 53.7037C91.9552 53.7037 91.1823 54.3823 91.1823 55.2194C91.1823 56.0565 91.9552 56.7351 92.9088 56.7351Z" fill="#F4C542"/>
<path opacity="0.5" d="M123.986 47.2622C124.701 47.2622 125.281 46.7532 125.281 46.1254C125.281 45.4976 124.701 44.9886 123.986 44.9886C123.271 44.9886 122.691 45.4976 122.691 46.1254C122.691 46.7532 123.271 47.2622 123.986 47.2622Z" fill="#F4C542"/>
<path opacity="0.7" d="M258.655 52.1881C259.608 52.1881 260.381 51.5095 260.381 50.6724C260.381 49.8353 259.608 49.1567 258.655 49.1567C257.701 49.1567 256.928 49.8353 256.928 50.6724C256.928 51.5095 257.701 52.1881 258.655 52.1881Z" fill="#F4C542"/>
<path opacity="0.5" d="M284.552 63.9346C285.268 63.9346 285.847 63.4256 285.847 62.7978C285.847 62.17 285.268 61.6611 284.552 61.6611C283.837 61.6611 283.258 62.17 283.258 62.7978C283.258 63.4256 283.837 63.9346 284.552 63.9346Z" fill="#F4C542"/>
<path opacity="0.22" d="M343.254 170.411H49.7458V177.989H343.254V170.411Z" fill="#86EFAC"/>
</g>
<defs>
<clipPath id="clip0_255_65">
<rect width="393" height="143.989" fill="white" transform="translate(0 34)"/>
</clipPath>
</defs>
</svg>
```

## File: src/features/auth/components/AuthWrapperContainer.tsx
```typescript
import React, { ReactNode } from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';

interface AuthWrapperContainerProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string;
}

export const AuthWrapperContainer = ({
  children,
  style,
  className = '',
}: AuthWrapperContainerProps) => (
  <View
    style={[
      {
        width: '100%',
        padding: 24,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.72)',
        borderWidth: 1.18,
        borderColor: 'rgba(255,255,255,0.65)',
        shadowColor: '#0D1B2E',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.10,
        shadowRadius: 24,
        elevation: 8,
      },
      style,
    ]}
  >
    {children}
  </View>
);
```

## File: src/features/auth/components/BrandHeader.tsx
```typescript
import React from 'react';
import { View, Text } from 'react-native';

export const BrandHeader = () => (
  <View className="items-center mb-8">
    <View className="w-16 h-16 bg-primary rounded-2xl items-center justify-center mb-3">
      <Text className="text-white font-bold text-2xl">H</Text>
    </View>
    <Text className="text-base font-bold text-primary tracking-widest">
      HOUSEOPS
    </Text>
    <Text className="text-xs text-text-secondary tracking-wider mt-0.5">
      VERIFIED MILITARY RELOCATION
    </Text>
  </View>
);
```

## File: src/features/auth/components/OptionCard.tsx
```typescript
import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface OptionCardProps {
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
  isSelected: boolean;
  onPress: () => void;
}

export const OptionCard = ({
  title,
  subtitle,
  iconName,
  isSelected,
  onPress,
}: OptionCardProps) => (
  <Pressable
    onPress={onPress}
    className={`w-full p-5 rounded-2xl border-2 mb-3 flex-row items-center gap-4 ${
      isSelected ? 'border-primary bg-primary/5' : 'border-border bg-surface'
    }`}
  >
    <View className={`w-12 h-12 rounded-xl items-center justify-center ${isSelected ? 'bg-primary' : 'bg-surfaceAlt'}`}>
      <Ionicons name={iconName} size={22} color={isSelected ? '#FFFFFF' : '#163B73'} />
    </View>
    <View className="flex-1">
      <Text className={`text-base font-bold ${isSelected ? 'text-primary' : 'text-text-primary'}`}>
        {title}
      </Text>
      <Text className="text-sm text-text-secondary mt-0.5" numberOfLines={2}>
        {subtitle}
      </Text>
    </View>
    {isSelected && <Ionicons name="checkmark-circle" size={22} color="#163B73" />}
  </Pressable>
);
```

## File: src/features/auth/components/SocialButton.tsx
```typescript
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SocialButtonProps {
  title: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

export const SocialButton = ({ title, iconName, onPress }: SocialButtonProps) => (
  <Pressable
    onPress={onPress}
    className="flex-row items-center justify-center gap-3 h-14 rounded-2xl border-[1.18px] border-border bg-surface w-full"
  >
    <Ionicons name={iconName} size={20} color="#163B73" />
    <Text className="text-base font-semibold text-text-primary">{title}</Text>
  </Pressable>
);
```

## File: src/features/auth/services/authService.ts
```typescript
// src/features/auth/services/authService.ts
import { AuthServiceResponse } from '../types/auth.types';
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const authService = {
  login: async (email: string, password: string): Promise<AuthServiceResponse> => {
    await delay(1200);
    return { success: true, token: 'mock-jwt-token-12345', user: { id: 'usr_8x9a2b', name: 'Bashar', email, role: 'military_family' } };
  },
  signUp: async (data: { fullName: string; email: string; password: string; phone: string; }): Promise<AuthServiceResponse> => {
    await delay(1500);
    if (data.email === 'exists@houseops.com') throw new Error('An account with this email already exists.');
    return { success: true };
  },
  requestPasswordReset: async (email: string): Promise<AuthServiceResponse> => { await delay(1200); return { success: true, message: `OTP sent to ${email}` }; },
  verifyOtp: async (otp: string): Promise<AuthServiceResponse> => { await delay(1000); if (otp !== '123456') throw new Error('Invalid verification code.'); return { success: true }; },
  resetPassword: async (newPassword: string): Promise<AuthServiceResponse> => { await delay(1200); return { success: true }; },
};
```

## File: src/features/onboarding/services/onboardingService.ts
```typescript
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const onboardingService = {
  saveRole: async (role: string): Promise<{ success: boolean }> => {
    await delay(800);
    return { success: true };
  },
  saveLocation: async (data: { currentCity: string; destinationCity: string; movingDate: string }): Promise<{ success: boolean }> => {
    await delay(800);
    return { success: true };
  },
};
```

## File: src/shared/components/index.ts
```typescript
// src/shared/components/index.ts
export * from './ui/Button';
export * from './ui/Input';
export * from './ui/Toast';
export * from './ui/EmptyState';
export * from './ui/Avatar';
export { ScreenWrapper } from './layout/ScreenWrapper';
export { SectionHeader } from './layout/SectionHeader';
```

## File: src/shared/context/MovePlanContext.tsx
```typescript
// src/shared/context/MovePlanContext.tsx
import React, { createContext, useContext, ReactNode } from 'react';
interface MovePlan { userName: string; from: string; to: string; moveDate: string; progress: number; }
const MovePlanContext = createContext<MovePlan | undefined>(undefined);
export const MovePlanProvider = ({ children }: { children: ReactNode }) => {
  const value: MovePlan = { userName: 'Bashar', from: 'Chicago', to: 'Texas', moveDate: 'Aug 15', progress: 40 };
  return <MovePlanContext.Provider value={value}>{children}</MovePlanContext.Provider>;
};
export const useMovePlan = (): MovePlan => { const ctx = useContext(MovePlanContext); if (!ctx) throw new Error('useMovePlan must be used within MovePlanProvider'); return ctx; };
```

## File: src/shared/hooks/useToast.ts
```typescript
// src/shared/hooks/useToast.ts
import { useCallback } from 'react';
import { toastSuccess, toastError, toastInfo, toastWarning } from '../utils/toast';

export const useToast = () => {
  const success = useCallback((title: string, message?: string) => toastSuccess(title, message), []);
  const error = useCallback((title: string, message?: string) => toastError(title, message), []);
  const info = useCallback((title: string, message?: string) => toastInfo(title, message), []);
  const warning = useCallback((title: string, message?: string) => toastWarning(title, message), []);
  return { success, error, info, warning };
};
```

## File: src/shared/theme/colors.ts
```typescript
// src/shared/theme/colors.ts
export const colors = {
  primary: '#163B73',
  primaryLight: '#275DAD',
  primaryXLight: '#EEF4FF',
  accent: '#F4C542',
  accentLight: '#FEF3C7',
  background: '#FAFBFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  textPrimary: '#0D1B2E',
  textSecondary: '#6A7282',
  textMuted: '#99A1AF',
  textInverse: '#FFFFFF',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',
  border: '#E5E7EB',
  borderStrong: '#CBD5E1',
  glassWhite: 'rgba(255,255,255,0.72)',
  glassBorder: 'rgba(255,255,255,0.65)',
  glassCard: 'rgba(255,255,255,0.7)',
  shadowColor: '#163B73',
} as const;
export type AppColors = typeof colors;
```

## File: src/shared/theme/index.ts
```typescript
export { colors } from './colors';
export { typography } from './typography';
export { spacing } from './spacing';
```

## File: src/shared/utils/emitter.ts
```typescript
// utils/emitter.ts
type Listener<T> = (val: T) => void;

export function createEmitter<T = void>() {
  let listeners: Listener<T>[] = [];

  return {
    subscribe: (listener: Listener<T>) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter((l) => l !== listener);
      };
    },
    emit: (val: T) => {
      listeners.forEach((l) => l(val));
    },
  };
}
```

## File: src/shared/utils/toast.ts
```typescript
// src/shared/utils/toast.ts
export type ToastType = 'success' | 'error' | 'info' | 'warning';
export interface ToastData { id: string; type: ToastType; title: string; message?: string; }
type Listener = (toasts: ToastData[]) => void;

class ToastEmitter {
  private listeners: Set<Listener> = new Set();
  private toasts: ToastData[] = [];
  private timers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener([...this.toasts]);
    return () => { this.listeners.delete(listener); };
  }
  private notify() { this.listeners.forEach((l) => l([...this.toasts])); }
  show(config: Omit<ToastData, 'id'>, durationMs = 3500) {
    const id = Math.random().toString(36).substring(2, 9);
    this.toasts = [...this.toasts, { id, ...config }];
    this.notify();
    if (durationMs > 0) this.startTimer(id, durationMs);
  }
  private startTimer(id: string, durationMs: number) {
    this.clearTimer(id);
    const timer = setTimeout(() => this.dismiss(id), durationMs + 500);
    this.timers.set(id, timer);
  }
  dismiss(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.clearTimer(id);
    this.notify();
  }
  private clearTimer(id: string) {
    const timer = this.timers.get(id);
    if (timer) { clearTimeout(timer); this.timers.delete(id); }
  }
  pause(id: string) { this.clearTimer(id); }
  resume(id: string) { this.startTimer(id, 2500); }
}

export const toastEmitter = new ToastEmitter();
export const toastSuccess = (title: string, message?: string) => toastEmitter.show({ type: 'success', title, message });
export const toastError = (title: string, message?: string) => toastEmitter.show({ type: 'error', title, message });
export const toastInfo = (title: string, message?: string) => toastEmitter.show({ type: 'info', title, message });
export const toastWarning = (title: string, message?: string) => toastEmitter.show({ type: 'warning', title, message });
```

## File: src/shared/utils/validation.ts
```typescript
// src/shared/utils/validation.ts
export const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
export const validatePassword = (password: string): boolean => password.length >= 8;
export const validatePhone = (phone: string): boolean => /^\+?[\d\s\-()]{7,15}$/.test(phone.trim());
export const validateRequired = (value: string): boolean => value.trim().length > 0;
```

## File: .gitignore
```
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# env files
.env*.local
.env*

#AI Helper
repomix-output*

# typescript
*.tsbuildinfo

# generated native folders
/ios
/android
```

## File: nativewind-env.d.ts
```typescript
/// <reference types="nativewind/types" />

// NOTE: This file should not be edited and should be committed with your source code. It is generated by NativeWind.

// Tells TypeScript that importing .css files is safe (for NativeWind)
declare module "*.css";
```

## File: src/features/auth/components/AuthHeader.tsx
```typescript
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  centered?: boolean;
}

export const AuthHeader = ({
  title,
  subtitle,
  showBack = false,
  centered = false,
}: AuthHeaderProps) => (
  <View className={`mb-6 ${centered ? 'items-center' : ''}`}>
    {showBack && (
      <Pressable onPress={() => router.back()} className="mb-4">
        <Ionicons name="arrow-back" size={24} color="#163B73" />
      </Pressable>
    )}
    <Text className={`text-2xl font-bold text-text-primary ${centered ? 'text-center' : ''}`}>
      {title}
    </Text>
    {subtitle && (
      <Text className={`text-sm text-text-secondary mt-1 ${centered ? 'text-center' : ''}`}>
        {subtitle}
      </Text>
    )}
  </View>
);
```

## File: src/features/auth/hooks/useCreatePassword.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validatePassword } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useCreatePassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const getStrength = (): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak';
    if (password.length < 10 || !/[A-Z]/.test(password) || !/\d/.test(password)) return 'medium';
    return 'strong';
  };

  const handleReset = async () => {
    if (!validatePassword(password)) { toast.error('Weak Password', 'Min. 8 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Mismatch', 'Passwords do not match.'); return; }

    setIsLoading(true);
    try {
      await authService.resetPassword(password);
      toast.success('Password Updated!', 'You can now sign in.');
      router.replace(ROUTES.AUTH.SUCCESS);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Reset failed.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset };
};
```

## File: src/features/auth/hooks/useForgotPassword.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validateEmail } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSendOTP = async () => {
    if (!validateEmail(email)) {
      toast.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    try {
      await authService.requestPasswordReset(email);
      toast.success('OTP Sent', `Check your inbox at ${email}.`);
      router.push(ROUTES.AUTH.VERIFY_OTP);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send OTP.';
      toast.error('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, isLoading, handleSendOTP };
};
```

## File: src/features/auth/hooks/useLogin.ts
```typescript
// src/features/auth/hooks/useLogin.ts
import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { UserRole } from '../../../constants/enums';
import { validateEmail } from '../../../shared/utils/validation';
import { User } from '../../../types';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { toast.error('Missing Fields', 'Please enter your email and password.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Please enter a valid email address.'); return; }
    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      if (response.success && response.user && response.token) {
        await login(response.user as User, response.token);
        switch (response.user.role) {
          case UserRole.MILITARY_FAMILY: router.replace(ROUTES.MILITARY.HOME); break;
          case UserRole.LANDLORD: toast.info('Coming Soon', 'Landlord dashboard is under development.'); break;
          case UserRole.BASE_PARTNER: toast.info('Coming Soon', 'Base Partner dashboard is under development.'); break;
          default: toast.error('Error', 'Unknown user role. Please contact support.');
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed.';
      toast.error('Login Failed', message);
    } finally { setIsLoading(false); }
  };
  return { email, setEmail, password, setPassword, isLoading, handleLogin };
};
```

## File: src/features/auth/hooks/useSignUp.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validateEmail, validatePassword, validatePhone } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useSignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [optInUpdates, setOptInUpdates] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSignUp = async () => {
    if (!fullName || !email || !phone || !password) {
      toast.error('Missing Fields', 'Please fill out all required fields.');
      return;
    }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Enter a valid email.'); return; }
    if (!validatePhone(phone)) { toast.error('Invalid Phone', 'Enter a valid phone number.'); return; }
    if (!validatePassword(password)) { toast.error('Weak Password', 'Min. 8 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Mismatch', 'Passwords do not match.'); return; }
    if (!acceptedTerms) { toast.warning('Terms Required', 'Accept the Privacy Policy to continue.'); return; }

    setIsLoading(true);
    try {
      await authService.signUp({ email, password, fullName, phone });
      toast.success('Account Created!', "Let's personalize your experience.");
      router.replace(ROUTES.ONBOARDING.ROLE_SELECTION);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      toast.error('Sign Up Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    fullName, setFullName,
    email, setEmail,
    phone, setPhone,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    acceptedTerms, setAcceptedTerms,
    optInUpdates, setOptInUpdates,
    isLoading,
    handleSignUp,
  };
};
```

## File: src/features/auth/hooks/useVerifyOtp.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export const useVerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast.error('Incomplete', 'Please enter the full 6-digit code.');
      return;
    }
    setIsLoading(true);
    try {
      await authService.verifyOtp(otp);
      router.push(ROUTES.AUTH.CREATE_PASSWORD);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Verification failed.';
      toast.error('Invalid Code', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { otp, setOtp, isLoading, handleVerify };
};
```

## File: src/features/onboarding/hooks/useLocationInfo.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { onboardingService } from '../services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';

export const useLocationInfo = () => {
  const [currentCity, setCurrentCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [movingDate, setMovingDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleContinue = async () => {
    if (!currentCity || !destinationCity) {
      toast.error('Missing Info', 'Please fill in both locations.');
      return;
    }
    setIsLoading(true);
    try {
      await onboardingService.saveLocation({ currentCity, destinationCity, movingDate });
      router.replace(ROUTES.MILITARY.HOME);
    } catch {
      toast.error('Error', 'Could not save your location info. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { currentCity, setCurrentCity, destinationCity, setDestinationCity, movingDate, setMovingDate, isLoading, handleContinue };
};
```

## File: src/features/onboarding/hooks/useRoleSelection.ts
```typescript
import { useState } from 'react';
import { router } from 'expo-router';
import { onboardingService } from '../services/onboardingService';
import { useToast } from '../../../shared/hooks/useToast';
import { ROUTES } from '../../../constants/routes';
import { Role, UserRole } from '../types/onboarding.types';

const ROLES: Role[] = [
  { id: 'military_family', title: 'Military Family', subtitle: 'Active duty, veterans & military spouses seeking verified relocation support.', iconName: 'shield' },
  { id: 'landlord', title: 'Landlord / Property Manager', subtitle: 'List and manage properties for verified military tenants.', iconName: 'business' },
  { id: 'base_partner', title: 'Base Partner', subtitle: 'Provide housing, services, schools, and support to military families.', iconName: 'briefcase' },
];

export const useRoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('military_family');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      await onboardingService.saveRole(selectedRole);
      router.push(ROUTES.ONBOARDING.LOCATION_INFO);
    } catch {
      toast.error('Error', 'Could not save your selection. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { roles: ROLES, selectedRole, setSelectedRole, isLoading, handleContinue };
};
```

## File: types/images.d.ts
```typescript
// types/images.d.ts
declare module "*.png" {
  const value: number;
  export default value;
}

declare module "*.jpg" {
  const value: number;
  export default value;
}

declare module "*.jpeg" {
  const value: number;
  export default value;
}

declare module "*.gif" {
  const value: number;
  export default value;
}

declare module "*.webp" {
  const value: number;
  export default value;
}

declare module "*.bmp" {
  const value: number;
  export default value;
}

declare module "*.svg" {
  import React from "react";
  import { SvgProps } from "react-native-svg";
  const content: React.FC<SvgProps>;
  export default content;
}
```

## File: app/_layout.tsx
```typescript
// app/_layout.tsx
import '../global.css';
import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { AppProviders } from '../src/providers/AppProviders';
import { useAuth } from '../src/shared/context/AuthContext';

function AuthGuard() {
  const { isAuthenticated, isReady } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = segments[0] === '(onboarding)';
    if (!isAuthenticated && !inAuthGroup && !inOnboarding) { router.replace('/(auth)/login'); } 
    else if (isAuthenticated && inAuthGroup) { router.replace('/(military)'); }
  }, [isAuthenticated, isReady, segments]);
  return null;
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AuthGuard />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(military)" />
      </Stack>
    </AppProviders>
  );
}
```

## File: metro.config.js
```javascript
// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

config.transformer.babelTransformerPath = require.resolve("react-native-svg-transformer");
config.resolver.assetExts = config.resolver.assetExts.filter((ext) => ext !== "svg");
config.resolver.sourceExts.push("svg");

const projectRoot = __dirname;
config.watchFolders = [projectRoot];

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith("@components")) {
    return context.resolveRequest(context, moduleName.replace("@components", path.resolve(projectRoot, "src/components")), platform);
  }
  if (moduleName.startsWith("@assets")) {
    return context.resolveRequest(context, moduleName.replace("@assets", path.resolve(projectRoot, "src/assets")), platform);
  }
  if (moduleName.startsWith("@src")) {
    return context.resolveRequest(context, moduleName.replace("@src", path.resolve(projectRoot, "src")), platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });
```

## File: tailwind.config.js
```javascript
// root tailwind.config.js
const { colors } = require('./src/shared/theme/colors');

module.exports = {
  // This preset is required by NativeWind!
  presets: [require("nativewind/preset")],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        "primary-light": colors.primaryLight,
        accent: colors.accent,
        background: colors.background,
        card: colors.card,
        "text-primary": colors.textPrimary,
        "text-secondary": colors.textSecondary,
        "text-muted": colors.textMuted,
        error: colors.error,
        success: colors.success,
        warning: colors.warning,
        border: colors.border,
      },
    },
  },
  plugins: [],
};
```

## File: app.json
```json
{
  "expo": {
    "name": "HouseOPS",
    "slug": "HouseOPS",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "scheme": "houseops",
    "androidStatusBar": {
      "translucent": true,
      "backgroundColor": "#00000000"
    },
    "plugins": [
      "expo-router",
      [
        "expo-location",
        {
          "locationAlwaysAndWhenInUsePermission": "Allow HouseOps to use your location to help you find properties nearby."
        }
      ]
    ],
    "ios": { "supportsTablet": true },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      },
      "package": "com.ayonghosh.HouseOPS",
      "backgroundColor": "#F2F4F8"
    },
    "web": { "favicon": "./assets/favicon.png" }
  }
}
```

## File: tsconfig.json
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx", ".expo/types/**/*.ts", "expo-env.d.ts"]
}
```

## File: app/index.tsx
```typescript
// app/index.tsx
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../src/shared/components/layout/ScreenWrapper';

export default function SplashScreen() {
  useEffect(() => { const timer = setTimeout(() => { router.replace('/(auth)/login'); }, 2000); return () => clearTimeout(timer); }, []);
  return (
    <ScreenWrapper>
      <View className="flex-1 items-center justify-center">
        <View className="w-24 h-24 bg-primary rounded-3xl items-center justify-center mb-4"><Text className="text-white font-bold text-4xl">H</Text></View>
        <Text className="text-sm font-bold text-primary tracking-[0.3em] mt-2">VERIFIED MILITARY RELOCATION</Text>
      </View>
    </ScreenWrapper>
  );
}
```

## File: package.json
```json
{
  "name": "houseops",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "2.2.0",
    "@react-native-community/datetimepicker": "9.1.0",
    "@react-navigation/bottom-tabs": "^7.18.15",
    "@react-navigation/native": "^7.3.15",
    "expo": "~57.0.10",
    "expo-blur": "~57.0.2",
    "expo-linear-gradient": "~57.0.1",
    "expo-location": "~57.0.7",
    "expo-router": "~57.0.9",
    "expo-status-bar": "~57.0.1",
    "expo-symbols": "~57.0.1",
    "nativewind": "^4.2.6",
    "react": "19.2.3",
    "react-native": "0.86.2",
    "react-native-reanimated": "4.5.1",
    "react-native-safe-area-context": "~5.7.0",
    "react-native-svg": "15.15.4",
    "react-native-svg-transformer": "^1.5.3",
    "react-native-worklets": "0.10.1",
    "react-refresh": "^0.18.0",
    "tailwindcss": "^3.4.19"
  },
  "devDependencies": {
    "@types/react": "~19.2.2",
    "babel-plugin-module-resolver": "^5.0.3",
    "babel-preset-expo": "^57.0.5",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios",
    "web": "expo start --web",
    "tailwind:watch": "tailwindcss -c ./src/shared/theme/tailwind.config.js -i ./global.css -o ./tailwind-output.css --watch"
  },
  "private": true
}
```
