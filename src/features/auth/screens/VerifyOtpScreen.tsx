import React, { useRef } from 'react';
import { View, Text, Pressable, TextInput } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { useVerifyOtp } from '../hooks/useVerifyOtp';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ROUTES } from '../../../constants/routes';
import { colors } from '../../../shared/theme';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';

export default function VerifyOtpScreen() {
  // 1. Get the flow + email params from the URL (?flow=signup&email=...)
  const { flow, email } = useLocalSearchParams<{ flow: 'signup' | 'reset'; email: string }>();

  // 2. Pass both to the hook — email tells the backend which account this
  //    code belongs to; flow tells the hook which endpoint/next-screen to use.
  const { otp, setOtp, isLoading, handleVerify, timer, resendCode } = useVerifyOtp(
    flow || 'reset',
    email || '',
  );

  const inputs = useRef<(TextInput | null)[]>([]);

  // Handle individual box input and auto-advance
  const handleOtpChange = (text: string, index: number) => {
    const newOtp = otp.split('');
    newOtp[index] = text;
    setOtp(newOtp.join(''));
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  // Handle backspace to go to previous box
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={0} safeTop={false} safeBottom={false}>
      <View className="flex-1">

        {/* --- EXACT FIGMA HEADER --- */}
        <View className="flex-row items-center pt-10 pb-5 px-5 gap-3">
       <BackButton />
          <Text className="text-[17px] font-semibold text-[#101828]">OTP Verification</Text>
        </View>

        {/* --- EXACT FIGMA 80x80 ICON CONTAINER --- */}
        <View className="items-center pb-6">
          <View
            className="w-20 h-20 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(36, 87, 162, 0.13)', borderWidth: 2, borderColor: 'rgba(35, 84, 157, 0.05)' }}
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="keypad-outline" size={24} color="#FFFFFF" />
            </LinearGradient>
          </View>
        </View>

        {/* --- SUBTEXT --- */}
        <Text className="text-[13px] text-[#6A7282] text-center px-5 leading-5">
          Enter the 6-digit verification code sent to your email address.
        </Text>

        {/* --- GLASS CARD & OTP INPUTS --- */}
        <View className="px-5 mt-6">
          <View
            className="p-5 rounded-3xl"
            style={{ backgroundColor: '#F9FAFC', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.6)', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 32, elevation: 4 }}
          >
            <View className="flex-row justify-center gap-1">
              {Array.from({ length: 6 }).map((_, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => { inputs.current[index] = ref; }}
                  value={otp[index] || ''}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  className="w-12 h-14 text-center text-base font-bold rounded-2xl"
                  style={{
                    backgroundColor: 'rgba(248, 248, 252, 0.9)',
                    borderWidth: 2,
                    borderColor: 'rgba(0, 0, 0, 0.07)',
                    color: '#111827',
                  }}
                />
              ))}
            </View>

            {/* --- LINKS --- */}
            <View className="items-center mt-5 gap-3">
              <Pressable onPress={resendCode}>
                {timer > 0 ? (
                  <Text className="text-[13px] font-medium text-gray-400">
                    Resend Code in {timer}s
                  </Text>
                ) : (
                  <Text className="text-[13px] font-semibold text-[#163B73]">
                    Resend Code
                  </Text>
                )}
              </Pressable>

              {/* Navigate to Forgot Password screen to change email */}
                          {/* Navigate to the correct screen based on the flow to change email */}
              <Pressable onPress={() => router.replace(flow === 'signup' ? ROUTES.AUTH.SIGN_UP : ROUTES.AUTH.FORGOT_PASSWORD)}>
                <Text className="text-[13px] font-medium text-[#99A1AF]">Change Email Address</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* --- STICKY FOOTER BUTTON --- */}
        <View className="mt-auto p-5">
          <Button title="Verify OTP" onPress={() => handleVerify(otp)} loading={isLoading} />
        </View>

      </View>
    </ScreenWrapper>
  );
}