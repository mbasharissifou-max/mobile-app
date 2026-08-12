import React from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { BAHSelectField } from './BAHSelectField';

interface Props {
  rank: string;

  dutyStation: string;

  zipCode: string;

  withDependents: boolean;

  yearsOfService: number;

  onRankPress: () => void;

  onDutyStationPress: () => void;

  onZipCodeChange: (text: string) => void;

  onDependentsChange: (value: boolean) => void;

  onYearsChange: (value: number) => void;
}

export function BAHServiceInformationCard({
  rank,
  dutyStation,
  zipCode,
  withDependents,
  yearsOfService,

  onRankPress,
  onDutyStationPress,
  onZipCodeChange,
  onDependentsChange,
  onYearsChange,
}: Props) {
  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons
          name="calculator-outline"
          size={15}
          color="#F4C542"
        />

        <Text style={styles.headerText}>
          Service Information
        </Text>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        {/* MILITARY RANK */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            Military Rank
          </Text>

          <View style={styles.fieldTopMargin}>
            <BAHSelectField
              value={rank}
              placeholder="Select Military Rank"
              onPress={onRankPress}
            />
          </View>
        </View>

        {/* DUTY STATION */}
        <View style={styles.fieldGroupWithTop}>
          <Text style={styles.label}>
            Duty Station
          </Text>

          <View style={styles.fieldTopMargin}>
            <BAHSelectField
              value={dutyStation}
              placeholder="Select Duty Station"
              disabled={!rank}
              disabledText="Select Military Rank First"
              onPress={onDutyStationPress}
            />
          </View>
        </View>

        {/* ZIP */}
        <View style={styles.fieldGroupWithTop}>
          <Text style={styles.label}>
            ZIP Code
          </Text>

          <TextInput
            style={styles.textInput}
            value={zipCode}
            onChangeText={(text) => {
              const cleaned =
                text.replace(/[^0-9]/g, '');

              onZipCodeChange(cleaned);
            }}
            keyboardType="number-pad"
            maxLength={5}
            placeholder="Enter ZIP Code"
            placeholderTextColor="#99A1AF"
          />
        </View>

        {/* DEPENDENT STATUS */}
        <View style={styles.fieldGroupWithTop}>
          <Text style={styles.label}>
            Dependent Status
          </Text>

          <View style={styles.dependentRow}>
            <TouchableOpacity
              style={[
                styles.dependentButton,

                withDependents
                  ? styles.dependentActive
                  : styles.dependentInactive,
              ]}
              activeOpacity={0.8}
              onPress={() => {
                onDependentsChange(true);
              }}
            >
              <Text
                style={[
                  styles.dependentText,

                  withDependents
                    ? styles.dependentTextActive
                    : styles.dependentTextInactive,
                ]}
              >
                With Dependents
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.dependentButton,

                !withDependents
                  ? styles.dependentActive
                  : styles.dependentInactive,
              ]}
              activeOpacity={0.8}
              onPress={() => {
                onDependentsChange(false);
              }}
            >
              <Text
                style={[
                  styles.dependentText,

                  !withDependents
                    ? styles.dependentTextActive
                    : styles.dependentTextInactive,
                ]}
              >
                Without
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* YEARS */}
        <View style={styles.fieldGroupWithTop}>
          <Text style={styles.label}>
            Years of Service
          </Text>

          <TextInput
            style={styles.textInput}
            value={
              yearsOfService === 0
                ? ''
                : String(yearsOfService)
            }
            onChangeText={(text) => {
              const cleaned =
                text.replace(/[^0-9]/g, '');

              onYearsChange(
                cleaned
                  ? Number(cleaned)
                  : 0,
              );
            }}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="Enter Years"
            placeholderTextColor="#99A1AF"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',

    padding: 16,

    borderRadius: 16,

    backgroundColor:
      '#FFFFFF',

    borderWidth: 1,

    borderColor:
      'rgba(255, 255, 255, 0.6)',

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

  header: {
    height: 21,

    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,
  },

  headerText: {
    fontSize: 14,

    lineHeight: 21,

    fontFamily: 'Inter_700Bold',

    color: '#163B73',
  },

  form: {
    paddingTop: 16,
  },

  fieldGroup: {
    width: '100%',
  },

  fieldGroupWithTop: {
    width: '100%',

    paddingTop: 12,
  },

  label: {
    height: 17,

    fontSize: 11,

    lineHeight: 16,

    letterSpacing: 0.275,

    textTransform: 'uppercase',

    fontFamily: 'Inter_600SemiBold',

    color: '#163B73',
  },

  fieldTopMargin: {
    paddingTop: 6,
  },

  textInput: {
    width: '100%',

    height: 39.5,

    marginTop: 6,

    borderRadius: 20,

    backgroundColor:
      'rgba(22, 59, 115, 0.05)',

    paddingHorizontal: 12,

    paddingVertical: 0,

    fontSize: 13,

    lineHeight: 20,

    fontFamily: 'Inter_400Regular',

    color: '#163B73',
  },

  dependentRow: {
    flexDirection: 'row',

    gap: 8,

    paddingTop: 6,
  },

  dependentButton: {
    flex: 1,

    height: 36.5,

    borderRadius: 20,

    alignItems: 'center',

    justifyContent: 'center',
  },

  dependentActive: {
    backgroundColor: '#163B73',

    ...Platform.select({
      ios: {
        shadowColor: '#000',

        shadowOffset: {
          width: 0,
          height: 4,
        },

        shadowOpacity: 0.1,

        shadowRadius: 6,
      },

      android: {
        elevation: 3,
      },
    }),
  },

  dependentInactive: {
    backgroundColor:
      'rgba(22, 59, 115, 0.08)',
  },

  dependentText: {
    fontSize: 11,

    lineHeight: 16,

    fontFamily: 'Inter_700Bold',
  },

  dependentTextActive: {
    color: '#FFFFFF',
  },

  dependentTextInactive: {
    color: '#163B73',
  },
});