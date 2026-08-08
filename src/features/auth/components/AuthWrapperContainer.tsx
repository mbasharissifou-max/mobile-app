import React, { ReactNode } from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../../../shared/theme';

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
        backgroundColor: '#F9FAFC',
        borderWidth: 1.18,
        borderColor: 'rgba(255,255,255,0.65)',
        shadowColor: colors.textPrimary,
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
