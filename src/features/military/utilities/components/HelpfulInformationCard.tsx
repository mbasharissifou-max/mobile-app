import React from 'react';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type {
  HelpfulInformationItem,
} from '../types/utility.types';

import { GlassCard } from './GlassCard';

interface HelpfulInformationCardProps {
  items: HelpfulInformationItem[];
}

function InformationIcon({
  type,
}: {
  type: HelpfulInformationItem['icon'];
}) {
  if (type === 'time') {
    return (
      <Ionicons
        name="time-outline"
        size={13}
        color="#275DAD"
      />
    );
  }

  if (type === 'military') {
    return (
      <Ionicons
        name="ribbon-outline"
        size={13}
        color="#F4C542"
      />
    );
  }

  return (
    <Text style={styles.dollarIcon}>
      $
    </Text>
  );
}

export function HelpfulInformationCard({
  items,
}: HelpfulInformationCardProps) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Ionicons
          name="information-circle-outline"
          size={15}
          color="#F4C542"
        />

        <Text style={styles.title}>
          Helpful Information
        </Text>
      </View>

      <View style={styles.rows}>
        {items.map(
          (item, index) => (
            <React.Fragment
              key={item.id}
            >
              <View
                style={[
                  styles.row,

                  index === 0
                    ? styles.firstRow
                    : styles.followingRow,
                ]}
              >
                <View
                  style={styles.left}
                >
                  <View
                    style={
                      styles.iconContainer
                    }
                  >
                    <InformationIcon
                      type={item.icon}
                    />
                  </View>

                  <Text
                    style={
                      styles.label
                    }
                  >
                    {item.label}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.value,

                    item.valueType ===
                      'success' &&
                      styles.successValue,
                  ]}
                >
                  {item.value}
                </Text>
              </View>

              {index <
                items.length - 1 && (
                <View
                  style={
                    styles.divider
                  }
                />
              )}
            </React.Fragment>
          )
        )}
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 163,

    marginTop: 16,

    padding: 16,
  },

  header: {
    height: 21,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,
  },

  title: {
    fontFamily:
      'Inter_700Bold',

    fontSize: 14,
    lineHeight: 21,

    color: '#163B73',
  },

  rows: {
    flex: 1,
  },

  row: {
    height: 18,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent:
      'space-between',
  },

  firstRow: {
    marginTop: 12,
  },

  followingRow: {
    marginTop: 10,
  },

  divider: {
    height: 1,

    marginTop: 10,

    backgroundColor:
      'rgba(22,59,115,0.06)',
  },

  left: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,
  },

  iconContainer: {
    width: 13,

    alignItems: 'center',

    justifyContent: 'center',
  },

  dollarIcon: {
    fontFamily:
      'Inter_600SemiBold',

    fontSize: 15,
    lineHeight: 18,

    color: '#275DAD',
  },

  label: {
    fontFamily:
      'Inter_400Regular',

    fontSize: 12,
    lineHeight: 18,

    color: '#4A5565',
  },

  value: {
    fontFamily:
      'Inter_600SemiBold',

    fontSize: 12,
    lineHeight: 18,

    color: '#163B73',
  },

  successValue: {
    color: '#00A63E',
  },
});