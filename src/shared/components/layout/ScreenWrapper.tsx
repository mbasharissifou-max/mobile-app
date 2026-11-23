import React from 'react';
import { ImageBackground, StatusBar, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenWrapperProps { 
  children: React.ReactNode; 
  scrollable?: boolean; 
  keyboardAware?: boolean; 
  padding?: number; 
  contentPadding?: number; 
  paddingHorizontal?: number; 
  safeTop?: boolean;
  safeBottom?: boolean;
  className?: string; 
  statusBarStyle?: 'dark-content' | 'light-content'; 
  /** When set (and `scrollable`), enables pull-to-refresh on the scroll view. */
  onRefresh?: () => unknown | Promise<unknown>;
}

export const ScreenWrapper = ({ 
  children, 
  scrollable = false, 
  keyboardAware = true, 
  padding, 
  contentPadding, 
  paddingHorizontal = 20, 
  safeTop = true,
  safeBottom = true,
  className = '', 
  statusBarStyle = 'dark-content',
  onRefresh,
}: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();
  const noop = React.useCallback(() => undefined, []);
  const { refreshControl } = usePullToRefresh(onRefresh ?? noop);
  const effectivePadding = contentPadding ?? padding;

  const content = scrollable ? (
    <ScrollView 
      style={{ flex: 1 }}
      contentContainerStyle={{ 
        paddingTop: safeTop ? insets.top + (effectivePadding ?? 0) : (effectivePadding ?? 0), 
        paddingBottom: safeBottom ? insets.bottom + 60 : 60, 
        paddingHorizontal: effectivePadding, 
        flexGrow: 1 
      }} 
      showsVerticalScrollIndicator={false} 
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
      refreshControl={onRefresh ? refreshControl : undefined}
    >
      {children}
    </ScrollView>
  ) : (
    <View 
      style={{ 
        flex: 1,
        paddingTop: safeTop ? insets.top : 0,
        paddingBottom: safeBottom ? insets.bottom : 0,
        paddingHorizontal: paddingHorizontal,
      }}
    >
      {children}
    </View>
  );

  const wrappedContent = keyboardAware ? (
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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

    </ImageBackground>
  );
};