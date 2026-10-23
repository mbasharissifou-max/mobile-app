import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React from 'react';
import { ScrollView, View, Text, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useNotifications } from '../hooks/useNotifications';
import NotificationSection from '../components/NotificationSection';
import type { PartnerNotification } from '../types/notification.types';
export default function PartnerNotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { notifications, markAsRead, markAllRead, loading, error, refetch } = useNotifications();
  const openNotification = (n: PartnerNotification) => {
    if (!n.isRead) markAsRead(n.id);
    if (n.route) router.push(n.route as any);
  };
  const { refreshControl } = usePullToRefresh(refetch);
  const unread = notifications.filter((n) => !n.isRead);
  const read = notifications.filter((n) => n.isRead);
  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} refreshControl={refreshControl} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}><Ionicons name="arrow-back" size={20} color={colors.textPrimary} /></Pressable>
            <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Notifications</Text>
          </View>
          {unread.length > 0 && <Pressable onPress={markAllRead}><Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>Mark all read</Text></Pressable>}
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          {loading && notifications.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}><ActivityIndicator color={colors.primary} /></View>
          ) : error && notifications.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}><Text style={{ color: colors.textSecondary }}>{error}. Pull down to try again.</Text></View>
          ) : notifications.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}><Text style={{ color: colors.textSecondary }}>No notifications</Text></View>
          ) : (
            <><NotificationSection title="New" notifications={unread} onOpen={openNotification} /><NotificationSection title="Earlier" notifications={read} onOpen={openNotification} /></>
          )}
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}
