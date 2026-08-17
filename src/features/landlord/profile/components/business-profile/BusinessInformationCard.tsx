// src/features/landlord/profile/components/business-profile/BusinessInformationCard.tsx

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { BusinessInformation } from '../../types/business-profile.types';
import { BusinessInformationRow } from './BusinessInformationRow';

interface Props {
  information: BusinessInformation;
}

export function BusinessInformationCard({ information }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Business Information</Text>

      <BusinessInformationRow
        icon="mail-outline"
        label="Email"
        value={information.email}
      />
      <BusinessInformationRow
        icon="call-outline"
        label="Phone"
        value={information.phone}
      />
      <BusinessInformationRow
        icon="globe-outline"
        label="Website"
        value={information.website}
      />
      <BusinessInformationRow
        icon="location-outline"
        label="Address"
        value={information.address}
      />
      <BusinessInformationRow
        icon="document-text-outline"
        label="License #"
        value={information.licenseNumber}
      />
      <BusinessInformationRow
        icon="business-outline"
        label="Experience"
        value={information.experience}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: '#1A2A3A',
  },
});