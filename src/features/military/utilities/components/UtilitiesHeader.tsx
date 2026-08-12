import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BackButton,
} from '@/shared/components/ui/BackButton/BackButton';

import {
  colors,
} from '@/shared/theme';

export function UtilitiesHeader() {
  return (
    <View style={styles.header}>
      <BackButton />

      <View
        pointerEvents="none"
        style={styles.titleContainer}
      >
        <Text
          style={[
            styles.title,
            {
              color: colors.textPrimary,
            },
          ]}
        >
          Utilities
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'relative',

    height: 40,

    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 16,
  },

  titleContainer: {
    position: 'absolute',

    left: 0,
    right: 0,

    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'Inter_700Bold',

    fontSize: 20,
    lineHeight: 24,

    textAlign: 'center',
  },
});