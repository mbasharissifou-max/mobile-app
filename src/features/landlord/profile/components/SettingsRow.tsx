
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SettingsRowProps {
  iconName: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  isLast?: boolean;
}

export function SettingsRow({
  iconName,
  title,
  subtitle,
  onPress,
  isLast = false,
}: SettingsRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      {/* Inner View owns the horizontal layout — never put flexDirection on Pressable */}
      <View style={[styles.rowInner, !isLast && styles.divider]}>

        {/* Icon circle */}
        <View style={styles.iconCircle}>
          <Ionicons name={iconName as any} size={17} color="#163B73" />
        </View>

        {/* Title + optional subtitle */}
        <View style={styles.textBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>

        {/* Chevron */}
        <Ionicons name="chevron-forward" size={16} color="#6B7FA3" />

      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.65,
  },
  rowInner: {
    flexDirection: 'row',       // horizontal layout lives here
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  divider: {
    borderBottomWidth: 1.17,
    borderBottomColor: 'rgba(22, 59, 115, 0.1)',
  },
  // Icon circle: 36×36, rgba(22,59,115,0.063) bg, radius 20
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(22, 59, 115, 0.063)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,            // explicit margin instead of gap
  },
  textBlock: {
    flex: 1,                    // fills remaining space, pushes chevron right
    marginRight: 8,
  },
  title: {
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
  },
  subtitle: {
    fontWeight: '500',
    fontSize: 12,
    lineHeight: 16,
    color: '#6B7FA3',
    marginTop: 2,
  },
});