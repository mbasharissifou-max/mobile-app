import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { QUICK_ACTIONS } from '../constants/dashboardData';
import { IoniconName } from '../types/home.types';
import { colors } from '@/shared/theme/colors';
const ActionButton = ({
  title,
  icon,
  gradient,
  route,
}: {
  title: string;
  icon: IoniconName;
  gradient: [string, string];
  route?: Href;
}) => (
  <Pressable
    onPress={() => route && router.push(route)}
    // Exact Figma Card Styling
    style={{
      width: '31%', // Fits 3 columns perfectly with space between
      backgroundColor: colors.surfaceWarm,
      borderWidth: 1.17,
      borderColor: 'rgba(255, 255, 255, 0.8)',
      borderRadius: 20,
      padding: 16,
      alignItems: 'center',
      gap: 10,
      marginBottom: 12, // Gap between rows
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.008,
      shadowRadius: 8,
      elevation: 2,
    }}
  >
    {/* Exact Figma Icon Container (44x44) */}
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={icon} size={22} color="#FFFFFF" />
    </LinearGradient>

    {/* Exact Figma Text Styling */}
    <Text 
      style={{ fontSize: 11, fontWeight: '600', color: colors.textPrimary, textAlign: 'center', lineHeight: 14 }} 
      numberOfLines={2}
    >
      {title}
    </Text>
  </Pressable>
);

export const QuickActions = () => (
  <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
    {/* Exact Figma Header Styling */}
    <Text style={{ fontSize: 17, fontWeight: '700', color: colors.textPrimary, marginBottom: 12 }}>
      Quick Actions
    </Text>
    
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
      {QUICK_ACTIONS.map((action) => (
        <ActionButton key={action.id} {...action} />
      ))}
    </View>
  </View>
);