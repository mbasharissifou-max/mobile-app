// src/shared/components/ui/Button/Button.tsx
import React from 'react';
import { Pressable, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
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
  sm: { height: 40, borderRadius: 12 },
  md: { height: 52, borderRadius: 16 },
  // Updated to match Figma: 55.99px height, 18px border radius
  lg: { height: 56, borderRadius: 18 }, 
};

// Updated to match Figma: 16px font size
const SIZE_TEXT: Record<NonNullable<ButtonProps['size']>, number> = { 
  sm: 16, 
  md: 18, 
  lg: 20 
};

export const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'lg', 
  loading = false, 
  disabled = false, 
  icon, 
  iconPosition = 'right', // Figma shows icon on the right
  className = '', 
  style, 
  textStyle, 
  gradientColors = ['#163B73', '#275DAD'] 
}: ButtonProps) => {
  const isDisabled = disabled || loading;
  const sizeStyle = SIZE_STYLES[size];
  const fontSize = SIZE_TEXT[size];
  
  // Added gap: 6 to match Figma auto-layout
  const baseLayout: ViewStyle = { 
    ...sizeStyle, 
    justifyContent: 'center', 
    alignItems: 'center', 
    flexDirection: 'row', 
    gap: 6, 
    ...style 
  };

  const renderContent = () => {
    if (loading) return <ActivityIndicator color={variant === 'primary' ? '#fff' : '#163B73'} size="small" />;
    return (
      <>
        {icon && iconPosition === 'left' && icon}
        <Text 
          style={[
            { 
              fontSize, 
              fontWeight: '700', // Matched Figma font weight
              color: variant === 'primary' ? '#FFFFFF' : variant === 'destructive' ? '#EF4444' : '#163B73',
              lineHeight: fontSize * 1.5 // Matched Figma 24px line height
            }, 
            textStyle
          ]}
        >
          {title}
        </Text>
        {icon && iconPosition === 'right' && icon}
      </>
    );
  };

  if (variant === 'primary') {
    return (
      <Pressable 
        onPress={onPress} 
        disabled={isDisabled} 
        className={`w-full ${className}`} 
        style={{
          opacity: isDisabled ? 0.6 : 1,
          // Figma Shadow: 0px 20px 40px rgba(22, 59, 115, 0.18)
          shadowColor: '#163B73',
          shadowOffset: { width: 0, height: 20 },
          shadowOpacity: 0.18,
          shadowRadius: 40,
          elevation: 10, // Android elevation approximation
        }}
      >
        {/* Figma Gradient: 135deg #163B73 0%, #275DAD 100% */}
        <LinearGradient 
          colors={gradientColors} 
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 1 }} 
          style={baseLayout}
        >
          {renderContent()}
        </LinearGradient>
      </Pressable>
    );
  }

  if (variant === 'secondary') {
    return (
      <Pressable 
        onPress={onPress} 
        disabled={isDisabled} 
        className={`w-full ${className}`} 
        style={[baseLayout, { opacity: isDisabled ? 0.6 : 1, backgroundColor: '#EEF4FF', borderWidth: 1.5, borderColor: '#275DAD' }]}
      >
        {renderContent()}
      </Pressable>
    );
  }

  if (variant === 'ghost') {
    return (
      <Pressable 
        onPress={onPress} 
        disabled={isDisabled} 
        className={`w-full ${className}`} 
        style={[baseLayout, { opacity: isDisabled ? 0.6 : 1 }]}
      >
        {renderContent()}
      </Pressable>
    );
  }

  // destructive
  return (
    <Pressable 
      onPress={onPress} 
      disabled={isDisabled} 
      className={`w-full ${className}`} 
      style={[baseLayout, { opacity: isDisabled ? 0.6 : 1, backgroundColor: '#FEE2E2', borderWidth: 1.5, borderColor: '#EF4444' }]}
    >
      {renderContent()}
    </Pressable>
  );
};