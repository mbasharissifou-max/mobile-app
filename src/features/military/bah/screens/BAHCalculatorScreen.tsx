import React, {
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  useRouter,
} from 'expo-router';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  useBAHCalculator,
} from '../hooks/useBAHCalculator';

import {
  BAHServiceInformationCard,
} from '../components/BAHServiceInformationCard';

import {
  BAHResultCard,
} from '../components/BAHResultCard';

import {
  BudgetProperties,
} from '../components/BudgetProperties';

import {
  BAHSelectionSheet,
  BAHSelectionOption,
} from '../components/BAHSelectionSheet';

import {
  MILITARY_RANKS,
  MILITARY_DUTY_STATIONS,
} from '../constants/bahData';

type PickerType =
  | 'rank'
  | 'dutyStation'
  | null;

export default function BAHCalculatorScreen() {
  const router =
    useRouter();

  const insets =
    useSafeAreaInsets();

  const [
    activePicker,
    setActivePicker,
  ] =
    useState<PickerType>(null);

  const {
    rank,
    setRank,

    dutyStation,
    setDutyStation,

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

  const rankOptions =
    useMemo<
      BAHSelectionOption[]
    >(() => {
      return MILITARY_RANKS.map(
        (item) => ({
          value: item.id,

          label: item.label,

          subtitle:
            item.category ===
            'enlisted'
              ? 'Enlisted'
              : item.category ===
                  'warrant'
                ? 'Warrant Officer'
                : 'Officer',
        }),
      );
    }, []);

  const stationOptions =
    useMemo<
      BAHSelectionOption[]
    >(() => {
      return MILITARY_DUTY_STATIONS.map(
        (station) => ({
          value: station,

          label: station,
        }),
      );
    }, []);

  const handleRankSelect = (
    selectedRank: string,
  ) => {
    if (
      selectedRank !== rank
    ) {
      setDutyStation('');
    }

    setRank(selectedRank);

    setActivePicker(null);
  };

  const handleStationSelect = (
    selectedStation: string,
  ) => {
    setDutyStation(
      selectedStation,
    );

    setActivePicker(null);
  };

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
    >
      {/* BACKGROUND */}
      <LinearGradient
        pointerEvents="none"
        colors={[
          '#FAFBFC',
          '#EEF4FF',
          '#F5F7FA',
        ]}
        locations={[
          0.0849,
          0.5415,
          0.9151,
        ]}
        start={{
          x: 0.15,
          y: 0,
        }}
        end={{
          x: 0.85,
          y: 1,
        }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,

          {
            paddingBottom:
              insets.bottom +
              40,
          },
        ]}
        showsVerticalScrollIndicator={
          false
        }
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View
          style={[
            styles.header,

            {
              paddingTop:
                insets.top +
                12,
            },
          ]}
        >
          <TouchableOpacity
            style={
              styles.backButton
            }
            activeOpacity={0.7}
            onPress={() => {
              router.back();
            }}
          >
            <Ionicons
              name="arrow-back"
              size={17}
              color="#163B73"
            />
          </TouchableOpacity>

          <Text
            style={
              styles.headerTitle
            }
          >
            BAH Calculator
          </Text>

          <View
            style={
              styles.calculatorIcon
            }
          >
            <Ionicons
              name="calculator-outline"
              size={17}
              color="#8B6914"
            />
          </View>
        </View>

        {/* CONTENT */}
        <View
          style={
            styles.mainContent
          }
        >
          <BAHServiceInformationCard
            rank={rank}
            dutyStation={
              dutyStation
            }
            zipCode={zipCode}
            withDependents={
              withDependents
            }
            yearsOfService={
              yearsOfService
            }

            onRankPress={() => {
              setActivePicker(
                'rank',
              );
            }}

            onDutyStationPress={() => {
              if (!rank) {
                return;
              }

              setActivePicker(
                'dutyStation',
              );
            }}

            onZipCodeChange={
              setZipCode
            }

            onDependentsChange={
              setWithDependents
            }

            onYearsChange={
              setYearsOfService
            }
          />

          {/* CALCULATE */}
          <View
            style={
              styles.calculateMargin
            }
          >
            <TouchableOpacity
              style={
                styles.calculateButton
              }
              activeOpacity={0.9}
              onPress={
                handleCalculate
              }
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
                style={
                  styles.calculateGradient
                }
              >
                <Ionicons
                  name="calculator-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text
                  style={
                    styles.calculateText
                  }
                >
                  Calculate My BAH
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* RESULT */}
          {showResult &&
            result && (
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
                  bahRate={
                    result.monthlyRate
                  }
                />
              </>
            )}
        </View>
      </ScrollView>

      {/* RANK SELECTOR */}
      <BAHSelectionSheet
        visible={
          activePicker ===
          'rank'
        }
        title="Select Military Rank"
        subtitle="Choose your current pay grade"
        icon="medal-outline"
        options={rankOptions}
        selectedValue={rank}
        showValueBadge
        onSelect={
          handleRankSelect
        }
        onClose={() => {
          setActivePicker(null);
        }}
      />

      {/* DUTY STATION SELECTOR */}
      <BAHSelectionSheet
        visible={
          activePicker ===
          'dutyStation'
        }
        title="Select Duty Station"
        subtitle={
          rank
            ? `Military Rank: ${rank}`
            : undefined
        }
        icon="location-outline"
        options={
          stationOptions
        }
        selectedValue={
          dutyStation
        }
        onSelect={
          handleStationSelect
        }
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
  },

  /**
   * Figma:
   * padding: 56px 20px 12px
   */
  header: {
    height: 104,

    paddingHorizontal: 20,

    paddingBottom: 12,

    flexDirection: 'row',

    alignItems: 'flex-end',

    justifyContent:
      'space-between',
  },

  backButton: {
    width: 36,

    height: 36,

    borderRadius: 18,

    backgroundColor:
      '#FFFFFF',

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.6)',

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

    fontFamily:
      'Inter_600SemiBold',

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
   * Figma:
   * padding 0 20 16
   */
  mainContent: {
    width: '100%',

    paddingHorizontal: 20,

    paddingBottom: 16,
  },

  calculateMargin: {
    paddingTop: 16,
  },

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

    justifyContent:
      'center',

    alignItems: 'center',

    gap: 8,
  },

  calculateText: {
    fontSize: 15,

    lineHeight: 22,

    fontFamily:
      'Inter_700Bold',

    color: '#FFFFFF',

    textAlign: 'center',
  },
});