import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { BackButton } from '../../../../shared/components/ui/BackButton';
import { NotificationSection } from '../components/NotificationSection';
import { NotificationCardSkeleton } from '../components/NotificationCard.skeleton';
import { useNotifications } from '../hooks/useNotifications';
import { colors } from '../../../../shared/theme';

export default function NotificationsScreen() {
  const { data, loading } = useNotifications();

  return (
    <ScreenWrapper scrollable>
      <ScrollView showsVerticalScrollIndicator={false} className="px-5 pt-4">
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
      </ScrollView>
    </ScreenWrapper>
  );
}