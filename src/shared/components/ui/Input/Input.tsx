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