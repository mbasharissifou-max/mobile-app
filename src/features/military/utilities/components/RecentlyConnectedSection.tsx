import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  RecentUtilityConnection,
  UtilityCategory,
} from '../types/utility.types';

import {
  RecentlyConnectedCard,
} from './RecentlyConnectedCard';

interface RecentlyConnectedSectionProps {
  connections:
    RecentUtilityConnection[];

  onConnectionPress: (
    category:
      UtilityCategory
  ) => void;
}

export function RecentlyConnectedSection({
  connections,
  onConnectionPress,
}: RecentlyConnectedSectionProps) {
  return (
    <View style={styles.section}>
      <Text
        allowFontScaling={false}
        style={styles.title}
      >
        Recently Connected
      </Text>

      <View style={styles.list}>
        {connections.map(
          (connection) => (
            <RecentlyConnectedCard
              key={connection.id}
              connection={
                connection
              }
              onPress={() =>
                onConnectionPress(
                  connection.category
                )
              }
            />
          )
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  /*
   * Figma:
   * padding-top: 16
   */
  section: {
    width: '100%',

    paddingTop: 16,
  },

  title: {
    height: 21,

    fontFamily:
      'Inter_700Bold',

    fontSize: 14,
    lineHeight: 21,

    color: '#163B73',

    includeFontPadding:
      false,
  },

  list: {
    marginTop: 12,

    gap: 8,
  },
});