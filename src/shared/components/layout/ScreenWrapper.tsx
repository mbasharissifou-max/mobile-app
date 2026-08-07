import React from 'react';
import { ImageBackground, StatusBar, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Toaster } from '../ui/Toast/Toaster';

interface ScreenWrapperProps { 
  children: React.ReactNode; 
  scrollable?: boolean; 
  keyboardAware?: boolean; 
  padding?: number; 
  contentPadding?: number; 
  paddingHorizontal?: number; 
  className?: string; 
  statusBarStyle?: 'dark-content' | 'light-content'; 
}

export const ScreenWrapper = ({ children, scrollable = false, keyboardAware = false, padding, contentPadding, paddingHorizontal = 20, className = '', statusBarStyle = 'dark-content' }: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();
  const effectivePadding = contentPadding ?? padding;

  const content = scrollable ? (
    <ScrollView 
      className="flex-1" 
      contentContainerStyle={{ 
        paddingTop: insets.top + (effectivePadding ?? 0), 
        paddingBottom: insets.bottom + 24, 
        paddingHorizontal: effectivePadding, 
        flexGrow: 1 
      }} 
      showsVerticalScrollIndicator={false} 
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${className}`} style={{ paddingTop: insets.top, paddingBottom: insets.bottom, padding, paddingHorizontal }}>{children}</View>
  );

  const wrappedContent = keyboardAware ? (
    <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>{content}</KeyboardAvoidingView>
  ) : content;

  return (
    // Reverted back to ImageBackground to perfectly match your Figma design
    <ImageBackground 
      source={require('@/assets/images/bg.png')} 
      resizeMode="cover" 
      className="flex-1"
    >
      <StatusBar translucent backgroundColor="transparent" barStyle={statusBarStyle} />
      {wrappedContent}
      <Toaster />
    </ImageBackground>
  );
};