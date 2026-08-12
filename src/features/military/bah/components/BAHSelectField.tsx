import React from 'react';

import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

interface BAHSelectFieldProps {
  value: string;

  placeholder: string;

  onPress: () => void;

  disabled?: boolean;

  disabledText?: string;
}

export function BAHSelectField({
  value,
  placeholder,
  onPress,
  disabled = false,
  disabledText,
}: BAHSelectFieldProps) {
  const text = disabled
    ? disabledText || placeholder
    : value || placeholder;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        disabled && styles.disabledContainer,
      ]}
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.text,
          !value && styles.placeholder,
          disabled && styles.disabledText,
        ]}
      >
        {text}
      </Text>

      <Ionicons
        name={
          disabled
            ? 'lock-closed-outline'
            : 'chevron-down'
        }
        size={14}
        color={
          disabled
            ? '#C7CBD2'
            : '#99A1AF'
        }
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',

    height: 39.5,

    borderRadius: 20,

    backgroundColor:
      'rgba(22, 59, 115, 0.05)',

    paddingHorizontal: 12,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',
  },

  disabledContainer: {
    opacity: 0.55,
  },

  text: {
    flex: 1,

    marginRight: 8,

    fontSize: 13,

    lineHeight: 20,

    fontFamily: 'Inter_400Regular',

    color: '#163B73',
  },

  placeholder: {
    color: '#99A1AF',
  },

  disabledText: {
    color: '#99A1AF',
  },
});