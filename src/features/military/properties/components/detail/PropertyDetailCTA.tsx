// src/features/military/properties/components/detail/PropertyDetailCTA.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface PropertyDetailCTAProps {
  onApply: () => void;
  paddingBottom: number;
}

export function PropertyDetailCTA({ onApply, paddingBottom }: PropertyDetailCTAProps) {
  return (
    <View style={[styles.container, { paddingBottom: paddingBottom + 12 }]}>
      <View style={styles.row}>
        <Pressable style={styles.applyBtn} onPress={onApply}>
          <LinearGradient
            colors={['#163B73', '#275DAD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          >
            <Text style={styles.applyText}>Apply Now</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  applyBtn: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  gradient: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
