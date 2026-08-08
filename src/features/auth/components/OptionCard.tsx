import React from 'react';
import { Pressable, View, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../shared/theme';

interface OptionCardProps {
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
}

export const OptionCard = ({ title, subtitle, iconName, selected, onPress }: OptionCardProps) => {
  const cardStyle: ViewStyle = selected
    ? {
        backgroundColor: '#E6EAF5',
        borderColor: colors.primary,
        borderWidth: 1.2,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 8,
      }
    : {
        backgroundColor: colors.surfaceCool,
        borderColor: 'rgba(255, 255, 255, 0.65)',
        borderWidth: 1.2,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 4,
      };

  return (
    <Pressable onPress={onPress} style={[{ borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 10 }, cardStyle]}>
      {/* Icon Container */}
      {selected ? (
        <LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 46, height: 46, borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name={iconName} size={22} color="#FFFFFF" />
        </LinearGradient>
      ) : (
        <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: 'rgba(22, 59, 115, 0.06)', justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name={iconName} size={22} color={colors.primary} />
        </View>
      )}

      {/* Text Container */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827', lineHeight: 21 }}>{title}</Text>
        <Text style={{ fontSize: 12, fontWeight: '500', color: '#6B7280', marginTop: 2, lineHeight: 17 }}>{subtitle}</Text>
      </View>

      {/* Radio Button */}
      {selected ? (
        <LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="checkmark-sharp" size={13} color="#FFFFFF" />
        </LinearGradient>
      ) : (
        <View style={{ width: 17, height: 17, borderRadius: 8.5, borderWidth: 1.4, borderColor: '#D1D5DB' }} />
      )}
    </Pressable>
  );
};
