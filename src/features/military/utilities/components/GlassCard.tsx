import React from 'react';

import {
  Platform,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function GlassCard({
  children,
  style,
}: GlassCardProps) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.60)',

    borderRadius: 16,

    ...Platform.select({
      ios: {
        shadowColor: '#163B73',
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 24,
      },

      android: {
        elevation: 4,
      },
    }),
  },
});