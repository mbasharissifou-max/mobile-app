import React from 'react';
import { View } from 'react-native';
import { ScreenWrapper } from '../../../shared/components/layout/ScreenWrapper';
import { NotificationSection } from '../components/NotificationSection';
import { NotificationSection as SectionType } from '../types/notification.types';

// Mock Data for now
const mockData: SectionType[] = [
  {
    title: 'Today',
    data: [
      { id: '1', icon: '💬', title: 'Your landlord replied', description: 'Sarah replied to your inquiry about the Lakewood unit.', time: '2m ago', isNew: true },
      { id: '2', icon: '✅', title: 'Property Verified', description: 'Stonegate Manor has been officially verified by HouseOps.', time: '1h ago', isNew: true },
    ]
  },
  {
    title: 'Yesterday',
    data: [
      { id: '3', icon: '🏠', title: 'New Listing Alert', description: 'A new 4BR home near Fort Sam Houston matches your criteria.', time: 'Yesterday', isNew: false },
    ]
  }
];

export default function NotificationsScreen() {
  return (
    <ScreenWrapper scrollable>
      <View className="px-5 pt-4">
        {mockData.map((section) => (
          <NotificationSection key={section.title} section={section} />
        ))}
      </View>
    </ScreenWrapper>
  );
}