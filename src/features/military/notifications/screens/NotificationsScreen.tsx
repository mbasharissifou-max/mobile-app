import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';
import { NotificationSection } from '../components/NotificationSection';
import { NotificationCardSkeleton } from '../components/NotificationCard.skeleton';
import { useNotifications } from '../hooks/useNotifications';
import { colors } from '../../../../shared/theme';

export default function NotificationsScreen() {
  const { data, loading, markAsRead, markAllRead, hasUnread, refetch } = useNotifications();

  return (
    <ScreenWrapper scrollable contentPadding={0} safeTop safeBottom={false} onRefresh={refetch}>
      <View className="px-5 pt-4">
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <BackButton />
            <Text className="text-xl font-bold ml-3" style={{ color: colors.textPrimary }}>
              Notifications
            </Text>
          </View>
          {hasUnread && (
            <Pressable onPress={markAllRead}>
              <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>
                Mark all read
              </Text>
            </Pressable>
          )}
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
            <NotificationSection
              key={section.title}
              section={section}
              onMarkRead={markAsRead}
            />
          ))
        )}
      </View>
    </ScreenWrapper>
  );
}