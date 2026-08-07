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