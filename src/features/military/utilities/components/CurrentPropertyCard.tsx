import React from 'react';

import {
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

import type {
  UtilityCurrentProperty,
} from '../types/utility.types';

import { GlassCard } from './GlassCard';

import {
  UtilityStatusPill,
} from './UtilityStatusPill';

interface CurrentPropertyCardProps {
  property: UtilityCurrentProperty;
}

export function CurrentPropertyCard({
  property,
}: CurrentPropertyCardProps) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.propertyIdentity}>
          <LinearGradient
            colors={[
              '#163B73',
              '#275DAD',
            ]}
            start={{
              x: 0,
              y: 0,
            }}
            end={{
              x: 1,
              y: 1,
            }}
            style={styles.homeIcon}
          >
            <Ionicons
              name="home-outline"
              size={16}
              color="#FFFFFF"
            />
          </LinearGradient>

          <View style={styles.titleArea}>
            <Text style={styles.label}>
              Current Property
            </Text>

            <Text
              style={styles.propertyName}
              numberOfLines={1}
            >
              {property.propertyName}
            </Text>
          </View>
        </View>

        <UtilityStatusPill
          label={property.statusLabel}
          variant="success"
          size="large"
          bold
        />
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>
            Address
          </Text>

          <Text style={styles.address}>
            {property.addressLine1}
            {'\n'}
            {property.addressLine2}
          </Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>
            Move-In Date
          </Text>

          <Text style={styles.moveInDate}>
            {property.moveInDate}
          </Text>

          <Text style={styles.relativeDate}>
            {property.moveInRelative}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 156,

    padding: 16,
  },

  topRow: {
    height: 36,

    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'flex-start',
  },

  propertyIdentity: {
    flex: 1,

    minWidth: 0,

    marginRight: 8,

    flexDirection: 'row',

    alignItems: 'center',
  },

  homeIcon: {
    width: 36,
    height: 36,

    borderRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 8,

    ...Platform.select({
      ios: {
        shadowColor: '#000000',

        shadowOffset: {
          width: 0,
          height: 4,
        },

        shadowOpacity: 0.1,

        shadowRadius: 6,
      },

      android: {
        elevation: 4,
      },
    }),
  },

  titleArea: {
    flex: 1,

    minWidth: 0,
  },

  label: {
    fontFamily:
      'Inter_500Medium',

    fontSize: 11,
    lineHeight: 16,

    color: '#99A1AF',
  },

  propertyName: {
    fontFamily:
      'Inter_700Bold',

    fontSize: 15,
    lineHeight: 19,

    color: '#163B73',
  },

  detailsRow: {
    height: 74,

    marginTop: 12,

    flexDirection: 'row',

    gap: 8,
  },

  detailBox: {
    flex: 1,

    height: 74,

    padding: 10,

    borderRadius: 20,

    backgroundColor:
      'rgba(22,59,115,0.05)',
  },

  detailLabel: {
    fontFamily:
      'Inter_500Medium',

    fontSize: 10,
    lineHeight: 15,

    color: '#99A1AF',
  },

  address: {
    marginTop: 2,

    fontFamily:
      'Inter_600SemiBold',

    fontSize: 12,
    lineHeight: 15,

    color: '#163B73',
  },

  moveInDate: {
    marginTop: 2,

    fontFamily:
      'Inter_600SemiBold',

    fontSize: 12,
    lineHeight: 18,

    color: '#163B73',
  },

  relativeDate: {
    marginTop: 4,

    fontFamily:
      'Inter_500Medium',

    fontSize: 10,
    lineHeight: 15,

    color: '#275DAD',
  },
});