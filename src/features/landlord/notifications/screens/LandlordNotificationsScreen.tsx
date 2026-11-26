import React from 'react';
import { View, Text } from 'react-native';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useNotifications } from '../hooks/useNotifications';
import { BackButton } from '@/shared/components/ui/BackButton/BackButton';
import NotificationSection from '../components/NotificationSection';
import NotificationCardSkeleton from '../components/NotificationCard.skeleton';

export default function LandlordNotificationsScreen() {
  const { notifications, markAsRead, markAllRead, loading, refetch } = useNotifications();

  const unread = notifications.filter((n) => !n.isRead);
  const read = notifications.filter((n) => n.isRead);

  return (
    <ScreenWrapper scrollable contentPadding={0} safeTop safeBottom={false} onRefresh={refetch}>
      <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <BackButton />
            <Text style={{ fontSize: 20, fontWeight: '700', marginLeft: 12, color: colors.textPrimary }}>
              Notifications
            </Text>
          </View>

          {unread.length > 0 && (
            <Text onPress={markAllRead} style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>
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
            <Text style={{ color: colors.textSecondary }}>No notifications</Text>
          </View>
        ) : (
          <>
            <NotificationSection title="New" notifications={unread} onMarkRead={markAsRead} />
            <NotificationSection title="Earlier" notifications={read} onMarkRead={markAsRead} />
          </>
        )}
      </View>
    </ScreenWrapper>
  );
}