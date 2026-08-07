import React from 'react';
import { View, Text } from 'react-native';

export const BrandHeader = () => (
  <View className="items-center mb-8">
    <View className="w-16 h-16 bg-primary rounded-2xl items-center justify-center mb-3">
      <Text className="text-white font-bold text-2xl">H</Text>
    </View>
    <Text className="text-base font-bold text-primary tracking-widest">
      HOUSEOPS
    </Text>
    <Text className="text-xs text-text-secondary tracking-wider mt-0.5">
      VERIFIED MILITARY RELOCATION
    </Text>
  </View>
);