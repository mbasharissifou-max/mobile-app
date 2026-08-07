// src/shared/components/ui/Avatar/Avatar.tsx
import React from 'react';
import { View, Text, Image } from 'react-native';
import { getInitials } from '../../../utils/formatters';

interface AvatarProps { name?: string; uri?: string; size?: number; }
export const Avatar = ({ name = '', uri, size = 44 }: AvatarProps) => {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 4 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 4, backgroundColor: '#275DAD', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.35 }}>{getInitials(name)}</Text>
    </View>
  );
};