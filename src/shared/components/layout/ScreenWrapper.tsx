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
  safeTop?: boolean;
  className?: string; 
  statusBarStyle?: 'dark-content' | 'light-content'; 
}

export const ScreenWrapper = ({ 
  children, 
  scrollable = false, 
  keyboardAware = false, 
  padding, 
  contentPadding, 
  paddingHorizontal = 20, 
  safeTop = true,
  className = '', 
  statusBarStyle = 'dark-content' 
}: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();
  const effectivePadding = contentPadding ?? padding;

  const content = scrollable ? (
    <ScrollView 
      style={{ flex: 1 }}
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
    <View 
      style={{ 
        flex: 1,
        paddingTop: safeTop ? insets.top : 0,
        paddingBottom: insets.bottom,
        paddingHorizontal: paddingHorizontal,
      }}
    >
      {children}
    </View>
  );

  const wrappedContent = keyboardAware ? (
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {content}
    </KeyboardAvoidingView>
  ) : content;

  return (
    <ImageBackground 
      source={require('@/assets/images/bg.png')} 
      resizeMode="cover" 
      style={{ flex: 1 }}
    >
      <StatusBar 
        translucent
        backgroundColor="transparent"
        barStyle={statusBarStyle} 
      />
      {wrappedContent}
      <Toaster />
    </ImageBackground>
  );
};