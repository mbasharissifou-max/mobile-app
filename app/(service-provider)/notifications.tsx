import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme';
import { useNotifications } from '@/features/landlord/notifications/hooks/useNotifications';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';
import NotificationSection from '@/features/landlord/notifications/components/NotificationSection';
import NotificationCardSkeleton from '@/features/landlord/notifications/components/NotificationCard.skeleton';
import { router } from 'expo-router';
import { serviceProviderNotificationRoute } from '@/features/notifications/notificationRoutes';

export default function ServiceProviderNotificationsScreen() {
  const { notifications, markAsRead, markAllRead, loading, refetch } = useNotifications(serviceProviderNotificationRoute);

  const unread = notifications.filter((n) => !n.isRead);
  const read = notifications.filter((n) => n.isRead);

  return (
    <ScreenWrapper
      scrollable
      contentPadding={0}
      safeTop
      safeBottom={false}
      onRefresh={refetch}
    >
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <BackButton onPress={() => router.back()} />
            <Text
              style={{
                fontSize: 20,
                fontWeight: '700',
                marginLeft: 12,
                color: colors.textPrimary || '#0F172A',
              }}
            >
              Notifications
            </Text>
          </View>

          {unread.length > 0 && (
            <Text
              onPress={markAllRead}
              style={{
                color: colors.primary || '#163B73',
                fontSize: 13,
                fontWeight: '600',
              }}
            >
              Mark all read
            </Text>
          )}
        </View>

        {loading ? (
          <>
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
            <NotificationCardSkeleton />
          </>
        ) : notifications.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Text style={{ color: colors.textSecondary || '#64748B' }}>
              No notifications yet
            </Text>
          </View>
        ) : (
          <>
            <NotificationSection
              title="New"
              notifications={unread}
              onMarkRead={markAsRead}
            />
            <NotificationSection
              title="Earlier"
              notifications={read}
              onMarkRead={markAsRead}
            />
          </>
        )}
      </View>
    </ScreenWrapper>
  );
}
