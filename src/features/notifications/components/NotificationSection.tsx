import React from 'react';
import { View, Text } from 'react-native';
import { NotificationCard } from './NotificationCard';
import { NotificationSection as SectionType } from '../types/notification.types';

export const NotificationSection = ({ section }: { section: SectionType }) => (
  <View className="mb-4">
    <Text className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 px-1">
      {section.title}
    </Text>
    {section.data.map((notification) => (
      <NotificationCard key={notification.id} notification={notification} />
    ))}
  </View>
);