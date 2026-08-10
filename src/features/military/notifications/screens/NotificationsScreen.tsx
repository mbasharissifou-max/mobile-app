// src/features/military/notifications/screens/NotificationsScreen.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';
import { NotificationSection } from '../components/NotificationSection';
import { NotificationCardSkeleton } from '../components/NotificationCard.skeleton';
import { useNotifications } from '../hooks/useNotifications';
import { colors } from '../../../../shared/theme';

export default function NotificationsScreen() {
  const { data, loading } = useNotifications();

  return (
    // FIX: Removed nested <ScrollView> since ScreenWrapper scrollable wraps it already
    <ScreenWrapper scrollable contentPadding={0}>
      <View className="px-5 pt-4">
        <View className="flex-row items-center mb-4">
          <BackButton />
          <Text className="text-xl font-bold ml-3" style={{ color: colors.textPrimary }}>
            Notifications
          </Text>
        </View>

        {loading ? (
          <>
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
          </>
        ) : (
          data.map((section) => (
            <NotificationSection key={section.title} section={section} />
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}