import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ViewStyle, ColorValue } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface InputProps {
  label: string; 
  value: string; 
  onChangeText: (text: string) => void; 
  placeholder?: string;
  secureTextEntry?: boolean; 
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
  error?: string; 
  hint?: string; 
  disabled?: boolean; 
  className?: string;
  iconName?: keyof typeof Ionicons.glyphMap; 
  rightElement?: React.ReactNode;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'; 
  maxLength?: number;
  customContainerStyle?: ViewStyle;
}

const getAutoIcon = (label: string, keyboardType: string, isPassword: boolean): keyof typeof Ionicons.glyphMap | null => {
  const l = label.toLowerCase();
  if (l.includes('name')) return 'person-outline';
  if (l.includes('phone') || keyboardType === 'phone-pad') return 'call-outline';
  if (l.includes('email') || keyboardType === 'email-address') return 'mail-outline';
  if (isPassword || l.includes('password')) return 'lock-closed-outline';
  return null;
};

export const Input = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  secureTextEntry = false, 
  keyboardType = 'default', 
  error, 
  hint, 
  disabled = false, 
  className = '', 
  iconName, 
  rightElement, 
  autoCapitalize = 'none', 
  maxLength,
  customContainerStyle
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const leftIcon = iconName ?? getAutoIcon(label, keyboardType, secureTextEntry);
  const isPasswordField = secureTextEntry;

  // Explicitly define colors as ColorValue to prevent TypeScript errors
  let backgroundColor: ColorValue = '#FFFFFF';
  let borderColor: ColorValue = '#E5E7EB';

  if (customContainerStyle?.backgroundColor) backgroundColor = customContainerStyle.backgroundColor;
  if (customContainerStyle?.borderColor) borderColor = customContainerStyle.borderColor;

  if (error) {
    backgroundColor = '#FEF2F2'; // red-50
    borderColor = '#EF4444'; // red-500
  } else if (isFocused) {
    borderColor = '#275DAD'; // primary-light
  }

  return (
    // ... rest of the component remains exactly the same
    <View style={{ marginBottom: 16, width: '100%' }}>
      {label && <Text style={{ fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 }}>{label}</Text>}
      
      <View 
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: '100%',
          backgroundColor: backgroundColor,
          paddingHorizontal: 16,
          height: 56,
          gap: 12,
          borderRadius: 16,
          borderWidth: 1.2,
          borderColor: borderColor,
          opacity: disabled ? 0.5 : 1,
        }}
      >
        {leftIcon && <Ionicons name={leftIcon} size={18} color={error ? '#EF4444' : isFocused ? '#275DAD' : '#9CA3AF'} />}
        <TextInput 
          value={value} 
          onChangeText={onChangeText} 
          placeholder={placeholder} 
          placeholderTextColor="#9CA3AF" 
          secureTextEntry={isPasswordField && !showPassword} 
          keyboardType={keyboardType} 
          autoCapitalize={autoCapitalize} 
          editable={!disabled} 
          maxLength={maxLength} 
          onFocus={() => setIsFocused(true)} 
          onBlur={() => setIsFocused(false)} 
          style={{
            flex: 1,
            fontSize: 15,
            color: '#111827', // Force text color to be dark
            padding: 0, // Remove default Android padding
          }}
        />
        {isPasswordField && (
          <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={20} color="#9CA3AF" />
          </Pressable>
        )}
        {rightElement && !isPasswordField && rightElement}
      </View>
      
      {error && <Text style={{ color: '#EF4444', fontSize: 14, marginTop: 6, marginLeft: 4 }}>{error}</Text>}
      {hint && !error && <Text style={{ color: '#6B7280', fontSize: 14, marginTop: 6, marginLeft: 4 }}>{hint}</Text>}
    </View>
  );
};