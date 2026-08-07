import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { AuthWrapperContainer } from '../components/AuthWrapperContainer';
import { useCreatePassword } from '../hooks/useCreatePassword';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function CreatePasswordScreen() {
  const { password, setPassword, confirmPassword, setConfirmPassword, isLoading, getStrength, handleReset } = useCreatePassword();
  const strength = getStrength();
  
  // Calculate how many bars to fill (0 to 4)
  const strengthBars = strength === 'weak' ? 1 : strength === 'medium' ? 2 : 4;
  const strengthColor = strength === 'weak' ? '#EF4444' : strength === 'medium' ? '#F59E0B' : '#22C55E';
  
  // Check if passwords match to turn the second input green
  const passwordsMatch = password.length > 0 && confirmPassword === password;

  return (
    <ScreenWrapper scrollable keyboardAware contentPadding={20}>
      <View className="w-full pt-3">
        
        {/* --- EXACT FIGMA BACK BUTTON --- */}
        <Pressable 
          onPress={() => router.back()} 
          className="w-10 h-10 rounded-xl border-[1.2px] border-[#E5E7EB] bg-white items-center justify-center"
          style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
        >
          <Ionicons name="arrow-back" size={18} color="#111827" />
        </Pressable>

        {/* --- EXACT FIGMA 80x80 ICON CONTAINER --- */}
        <View className="w-full items-center mt-10 mb-8">
          <View 
            className="w-20 h-20 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(36, 87, 162, 0.13)', borderWidth: 2, borderColor: 'rgba(35, 84, 157, 0.05)' }}
          >
            <LinearGradient
              colors={['#163B73', '#275DAD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="lock-closed" size={24} color="#FFFFFF" />
            </LinearGradient>
          </View>
        </View>

        {/* --- GLASS CARD --- */}
        <AuthWrapperContainer style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
          
          {/* --- HEADER TEXT --- */}
          <Text className="text-[24px] font-bold text-[#111827] tracking-[-0.3px] leading-[36px]">
            Create New Password
          </Text>
          <Text className="text-[14px] text-[#6B7280] mt-2 leading-[23px]">
            Your new password must be different from your previously used password.
          </Text>

          {/* --- INPUTS --- */}
          <View className="mt-6">
            <Input 
              label="New Password" 
              value={password} 
              onChangeText={setPassword} 
              placeholder="Min. 8 characters" 
              secureTextEntry 
              iconName="lock-closed-outline"
            />
            
            {/* --- EXACT FIGMA PASSWORD STRENGTH BAR --- */}
            {password.length > 0 && (
              <View className="mt-3 mb-4">
                <View className="flex-row gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <View 
                      key={i} 
                      className="flex-1 h-1 rounded-full"
                      style={{ backgroundColor: i <= strengthBars ? strengthColor : '#E5E7EB' }}
                    />
                  ))}
                </View>
                <Text className="text-[12px] mt-1.5" style={{ color: strengthColor }}>
                  {strength === 'weak' ? 'Weak' : strength === 'medium' ? 'Medium' : 'Strong'}
                </Text>
              </View>
            )}

            {/* --- CONFIRM PASSWORD INPUT --- */}
            <View className="mt-1">
              <Input 
                label="Confirm New Password" 
                value={confirmPassword} 
                onChangeText={setConfirmPassword} 
                placeholder="Re-enter new password" 
                secureTextEntry 
                iconName="lock-closed-outline"
                // Apply Figma success styling if passwords match
                customContainerStyle={passwordsMatch ? { backgroundColor: '#F0FDF4', borderColor: '#22C55E', borderWidth: 1.2 } : {}}
              />
            </View>
          </View>

          {/* --- PRIMARY BUTTON --- */}
          <View className="mt-6">
            <Button title="Update Password" onPress={handleReset} loading={isLoading} />
          </View>

        </AuthWrapperContainer>
      </View>
    </ScreenWrapper>
  );
}