import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface UtilityStatusPillProps {
  label: string;

  variant:
    | 'success'
    | 'pending';

  width?: number;

  size?: 'normal' | 'large';

  bold?: boolean;
}

export function UtilityStatusPill({
  label,
  variant,
  width,
  size = 'normal',
  bold = false,
}: UtilityStatusPillProps) {
  const success =
    variant === 'success';

  const large =
    size === 'large';

  return (
    <View
      style={[
        styles.pill,

        success
          ? styles.successPill
          : styles.pendingPill,

        {
          width,

          height: large
            ? 23
            : 19,
        },
      ]}
    >
      <Text
        allowFontScaling={false}
        numberOfLines={1}
        style={[
          styles.text,

          success
            ? styles.successText
            : styles.pendingText,

          bold &&
            styles.boldText,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexShrink: 0,

    paddingHorizontal: 8,

    borderRadius: 999,

    alignItems: 'center',

    justifyContent: 'center',
  },

  successPill: {
    backgroundColor: '#DCFCE7',
  },

  pendingPill: {
    backgroundColor: '#FEF3C6',
  },

  text: {
    fontFamily:
      'Inter_600SemiBold',

    fontSize: 10,
    lineHeight: 15,

    textAlign: 'center',

    includeFontPadding: false,
  },

  boldText: {
    fontFamily:
      'Inter_700Bold',
  },

  successText: {
    color: '#008236',
  },

  pendingText: {
    color: '#BB4D00',
  },
});