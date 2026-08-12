import React from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export interface BAHSelectionOption {
  value: string;
  label: string;
  subtitle?: string;
}

interface BAHSelectionSheetProps {
  visible: boolean;
  title: string;
  subtitle?: string;

  icon:
    | 'medal-outline'
    | 'location-outline';

  options: BAHSelectionOption[];

  selectedValue: string;

  onSelect: (value: string) => void;
  onClose: () => void;

  showValueBadge?: boolean;
}

export function BAHSelectionSheet({
  visible,
  title,
  subtitle,
  icon,
  options,
  selectedValue,
  onSelect,
  onClose,
  showValueBadge = false,
}: BAHSelectionSheetProps) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay}>
      {/* Dark background */}
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
      />

      {/* Bottom sheet */}
      <View style={styles.sheet}>
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.headerIcon}>
              <Ionicons
                name={icon}
                size={18}
                color="#163B73"
              />
            </View>

            <View style={styles.headerText}>
              <Text style={styles.title}>
                {title}
              </Text>

              {!!subtitle && (
                <Text style={styles.subtitle}>
                  {subtitle}
                </Text>
              )}
            </View>
          </View>

          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            hitSlop={10}
          >
            <Ionicons
              name="close"
              size={22}
              color="#163B73"
            />
          </Pressable>
        </View>

        {/* Options */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
        >
          {options.map((option) => {
            const selected =
              selectedValue === option.value;

            return (
              <Pressable
                key={option.value}
                onPress={() => {
                  onSelect(option.value);
                }}
                style={({ pressed }) => [
                  styles.option,

                  selected &&
                    styles.optionSelected,

                  pressed && {
                    opacity: 0.75,
                  },
                ]}
              >
                <View style={styles.optionLeft}>
                  {/* Rank badge */}
                  {showValueBadge ? (
                    <View
                      style={[
                        styles.rankBadge,

                        selected &&
                          styles.rankBadgeSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.rankBadgeText,

                          selected &&
                            styles.selectedText,
                        ]}
                      >
                        {option.value}
                      </Text>
                    </View>
                  ) : (
                    /* Duty station icon */
                    <View
                      style={[
                        styles.locationIcon,

                        selected &&
                          styles.locationIconSelected,
                      ]}
                    >
                      <Ionicons
                        name="location-outline"
                        size={17}
                        color={
                          selected
                            ? '#FFFFFF'
                            : '#163B73'
                        }
                      />
                    </View>
                  )}

                  <View style={styles.optionTextArea}>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.optionLabel,

                        selected &&
                          styles.selectedText,
                      ]}
                    >
                      {option.label}
                    </Text>

                    {!!option.subtitle && (
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.optionSubtitle,

                          selected &&
                            styles.selectedSubtitle,
                        ]}
                      >
                        {option.subtitle}
                      </Text>
                    )}
                  </View>
                </View>

                {/* Only show icon if selected */}
                {selected && (
                  <View style={styles.checkCircle}>
                    <Ionicons
                      name="checkmark"
                      size={13}
                      color="#163B73"
                    />
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
overlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,

  zIndex: 9999,
  elevation: 9999,

  backgroundColor: 'transparent',

  justifyContent: 'flex-end',
},

  sheet: {
    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,

    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,

    maxHeight: '72%',

    ...Platform.select({
      ios: {
        shadowColor: '#000',

        shadowOffset: {
          width: 0,
          height: -4,
        },

        shadowOpacity: 0.12,
        shadowRadius: 18,
      },

      android: {
        elevation: 30,
      },
    }),
  },

  handle: {
    width: 42,
    height: 4,

    borderRadius: 999,

    backgroundColor: '#D8DDE5',

    alignSelf: 'center',

    marginBottom: 14,
  },

  header: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    paddingBottom: 14,

    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  headerLeft: {
    flex: 1,

    flexDirection: 'row',

    alignItems: 'center',

    paddingRight: 12,
  },

  headerIcon: {
    width: 38,
    height: 38,

    borderRadius: 19,

    backgroundColor: '#F2F6FB',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 10,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 16,

    lineHeight: 21,

    fontFamily: 'Inter_600SemiBold',

    color: '#163B73',
  },

  subtitle: {
    fontSize: 11,

    lineHeight: 16,

    fontFamily: 'Inter_400Regular',

    color: '#8A94A5',

    marginTop: 1,
  },

  closeButton: {
    width: 34,
    height: 34,

    borderRadius: 17,

    backgroundColor: '#F6F8FA',

    justifyContent: 'center',
    alignItems: 'center',
  },

  scroll: {
    flexShrink: 1,
  },

  list: {
    paddingTop: 10,
    paddingBottom: 4,
  },

  option: {
    width: '100%',

    minHeight: 52,

    borderRadius: 14,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginBottom: 7,

    backgroundColor: '#F7F9FC',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',
  },

  optionSelected: {
    backgroundColor: '#163B73',
  },

  optionLeft: {
    flex: 1,

    minWidth: 0,

    flexDirection: 'row',

    alignItems: 'center',
  },

  optionTextArea: {
    flex: 1,
    minWidth: 0,
  },

  rankBadge: {
    width: 44,
    height: 34,

    borderRadius: 10,

    backgroundColor: '#E9EFF7',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 11,
  },

  rankBadgeSelected: {
    backgroundColor:
      'rgba(255,255,255,0.16)',
  },

  rankBadgeText: {
    fontSize: 11,

    fontFamily: 'Inter_600SemiBold',

    color: '#49668D',
  },

  locationIcon: {
    width: 34,
    height: 34,

    borderRadius: 17,

    backgroundColor: '#EAF0F8',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 11,
  },

  locationIconSelected: {
    backgroundColor:
      'rgba(255,255,255,0.16)',
  },

  optionLabel: {
    fontSize: 13,

    lineHeight: 17,

    fontFamily: 'Inter_600SemiBold',

    color: '#334E75',
  },

  optionSubtitle: {
    fontSize: 10,

    lineHeight: 14,

    fontFamily: 'Inter_400Regular',

    color: '#8B96A7',

    marginTop: 1,
  },

  selectedText: {
    color: '#FFFFFF',
  },

  selectedSubtitle: {
    color:
      'rgba(255,255,255,0.72)',
  },

  checkCircle: {
    width: 23,
    height: 23,

    borderRadius: 12,

    marginLeft: 10,

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
  },
});