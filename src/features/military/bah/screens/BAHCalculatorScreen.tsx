import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';

import { useBAHCalculator } from '../hooks/useBAHCalculator';

import { BAHServiceInformationCard } from '../components/BAHServiceInformationCard';
import { BAHResultCard } from '../components/BAHResultCard';
import { BudgetProperties } from '../components/BudgetProperties';

import {
  BAHSelectionSheet,
  BAHSelectionOption,
} from '../components/BAHSelectionSheet';

import { MILITARY_RANKS } from '../constants/bahData';

import { InstallationPickerModal } from '../../destination/InstallationPickerModal';
import type { ApiInstallation } from '../../destination/installationsApi';
import { useDestination, cityName } from '../../destination/useDestination';
import { reverseGeocodeZip } from '@/services/googlePlaces';
import { useToast } from '@/shared/hooks/useToast';

type PickerType = 'rank' | 'dutyStation' | null;

export default function BAHCalculatorScreen() {
  const router = useRouter();

  const [activePicker, setActivePicker] =
    useState<PickerType>(null);

  const {
    rank,
    setRank,

    dutyStation,
    setDutyStation,

    stationCity,
    setStationCity,

    zipCode,
    setZipCode,

    withDependents,
    setWithDependents,

    yearsOfService,
    setYearsOfService,

    result,
    showResult,

    handleCalculate,
  } = useBAHCalculator();

  const rankOptions = useMemo<BAHSelectionOption[]>(
    () =>
      MILITARY_RANKS.map((item) => ({
        value: item.id,
        label: item.label,
        subtitle:
          item.category === 'enlisted'
            ? 'Enlisted'
            : item.category === 'warrant'
              ? 'Warrant Officer'
              : 'Officer',
      })),
    [],
  );

  const toast = useToast();

  // Start from the family's destination: its installation and ZIP are the
  // most likely thing they want a BAH rate for.
  const destination = useDestination();
  const prefilled = useRef(false);
  useEffect(() => {
    if (prefilled.current || destination.loading || !destination.hasDestination) return;
    prefilled.current = true;
    if (destination.installationName) setDutyStation(destination.installationName);
    if (destination.city) setStationCity(destination.city);
    if (destination.zip) setZipCode(destination.zip.slice(0, 5));
  }, [destination, setDutyStation, setStationCity, setZipCode]);

  const handleRankSelect = (selectedRank: string) => {
    setRank(selectedRank);
    setActivePicker(null);
  };

  // Picking a station sets the station AND the ZIP the rate is looked up by.
  const handleStationSelect = async (station: ApiInstallation | null) => {
    setActivePicker(null);
    if (!station) {
      setDutyStation('');
      setStationCity('');
      return;
    }
    setDutyStation(station.name);
    setStationCity(cityName(station.city));
    const [lat, lng] = (station.gpsCoordinates ?? '').split(',').map((n) => Number(n.trim()));
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      try {
        const zip = await reverseGeocodeZip(lat, lng);
        if (zip) {
          setZipCode(zip);
          return;
        }
      } catch {
        // fall through to the manual hint
      }
    }
    toast.info('Enter the ZIP code for this station');
  };

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={17}
              color="#163B73"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            BAH Calculator
          </Text>

          <View style={styles.calculatorIcon}>
            <Ionicons
              name="calculator-outline"
              size={17}
              color="#8B6914"
            />
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <BAHServiceInformationCard
            rank={rank}
            dutyStation={dutyStation}
            zipCode={zipCode}
            withDependents={withDependents}
            yearsOfService={yearsOfService}
            onRankPress={() => {
              setActivePicker('rank');
            }}
            onDutyStationPress={() => {
              setActivePicker('dutyStation');
            }}
            onZipCodeChange={setZipCode}
            onDependentsChange={setWithDependents}
            onYearsChange={setYearsOfService}
          />

          {/* Calculate */}
          <View style={styles.calculateMargin}>
            <TouchableOpacity
              style={styles.calculateButton}
              activeOpacity={0.9}
              onPress={handleCalculate}
            >
              <LinearGradient
                pointerEvents="none"
                colors={[
                  '#163B73',
                  '#173D77',
                  '#18407B',
                  '#1A427F',
                  '#1B4483',
                  '#1C4787',
                  '#1D498B',
                  '#1E4C8F',
                  '#204E94',
                  '#215198',
                  '#22539C',
                  '#2356A0',
                  '#2458A4',
                  '#265AA9',
                  '#275DAD',
                ]}
                start={{
                  x: 0,
                  y: 0,
                }}
                end={{
                  x: 1,
                  y: 0,
                }}
                style={styles.calculateGradient}
              >
                <Ionicons
                  name="calculator-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text style={styles.calculateText}>
                  Calculate My BAH
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Result */}
          {showResult && result && (
            <>
              <BAHResultCard
                result={result}
                onFindProperties={() => {
                  router.push(
                    '/(military)/properties' as any,
                  );
                }}
              />

              <BudgetProperties
                bahRate={result.monthlyRate}
                city={stationCity}
              />
            </>
          )}
        </View>
      </ScrollView>

      {/* Rank Selector */}
      <BAHSelectionSheet
        visible={activePicker === 'rank'}
        title="Select Military Rank"
        subtitle="Choose your current pay grade"
        icon="medal-outline"
        options={rankOptions}
        selectedValue={rank}
        showValueBadge
        onSelect={handleRankSelect}
        onClose={() => {
          setActivePicker(null);
        }}
      />

      {/* Duty Station Selector */}
      <InstallationPickerModal
        visible={activePicker === 'dutyStation'}
        title="Select Duty Station"
        selectedId={null}
        allowClear={false}
        onSelect={handleStationSelect}
        onClose={() => {
          setActivePicker(null);
        }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingBottom: 40,
  },

  /**
   * Header
   */
  header: {
    height: 104,

    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,

    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 36,
    height: 36,

    borderRadius: 18,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',

    alignItems: 'center',
    justifyContent: 'center',

    ...Platform.select({
      ios: {
        shadowColor: '#000',

        shadowOffset: {
          width: 0,
          height: 1,
        },

        shadowOpacity: 0.1,
        shadowRadius: 3,
      },

      android: {
        elevation: 2,
      },
    }),
  },

  headerTitle: {
    height: 26,

    fontSize: 17,
    lineHeight: 26,

    letterSpacing: -0.425,

    fontFamily: 'Inter_600SemiBold',

    color: '#163B73',

    textAlign: 'center',
  },

  calculatorIcon: {
    width: 36,
    height: 36,

    borderRadius: 18,

    backgroundColor:
      'rgba(244, 197, 66, 0.2)',

    alignItems: 'center',
    justifyContent: 'center',
  },

  /**
   * Main Content
   */
  mainContent: {
    width: '100%',

    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  calculateMargin: {
    paddingTop: 16,
  },

  /**
   * Calculate Button
   */
  calculateButton: {
    width: '100%',
    height: 54.5,

    borderRadius: 16,

    overflow: 'hidden',

    ...Platform.select({
      ios: {
        shadowColor: '#000',

        shadowOffset: {
          width: 0,
          height: 10,
        },

        shadowOpacity: 0.1,
        shadowRadius: 15,
      },

      android: {
        elevation: 8,
      },
    }),
  },

  calculateGradient: {
    flex: 1,

    borderRadius: 16,

    flexDirection: 'row',

    justifyContent: 'center',
    alignItems: 'center',

    gap: 8,
  },

  calculateText: {
    fontSize: 15,
    lineHeight: 22,

    fontFamily: 'Inter_700Bold',

    color: '#FFFFFF',

    textAlign: 'center',
  },
});