// Registers this phone for push notifications (messages + incoming calls when
// the app is closed) and opens the right chat when a notification is tapped.
// Safe to run when push is not configured yet: every step is try/catch'd.
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { useAuth } from '@/shared/context/AuthContext';
import { ROUTES } from '@/constants/routes';
import { useRegisterPushTokenMutation } from '../services/messagingApi';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function chatRoute(role: string | null | undefined, conversationId: string): string {
  if (role === 'landlord') return ROUTES.LANDLORD.CHAT(conversationId);
  if (role === 'service_provider') return ROUTES.SERVICE_PROVIDER.CHAT(conversationId);
  return ROUTES.MILITARY.CHAT(conversationId);
}

export function usePushRegistration() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [registerToken] = useRegisterPushTokenMutation();

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    (async () => {
      try {
        if (Platform.OS === 'android') {
          await Notifications.setNotificationChannelAsync('messages', {
            name: 'Messages',
            importance: Notifications.AndroidImportance.HIGH,
          });
          await Notifications.setNotificationChannelAsync('reminders', {
            name: 'Reminders',
            importance: Notifications.AndroidImportance.DEFAULT,
          });
          await Notifications.setNotificationChannelAsync('calls', {
            name: 'Incoming calls',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 800, 600, 800],
          });
        }
        const current = await Notifications.getPermissionsAsync();
        let granted = current.granted;
        if (!granted) granted = (await Notifications.requestPermissionsAsync()).granted;
        if (!granted || cancelled) return;

        const projectId =
          (Constants.expoConfig?.extra as any)?.eas?.projectId ?? (Constants as any).easConfig?.projectId;
        if (!projectId) {
          console.warn('[push] No EAS projectId in app.json (extra.eas.projectId) — push disabled.');
          return;
        }
        const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
        if (!cancelled && token) await registerToken({ token }).unwrap();
      } catch (e) {
        console.warn('[push] registration skipped:', e);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data as any;
      if (data?.conversationId) {
        router.push(chatRoute(user?.role, String(data.conversationId)) as any);
      } else if (data?.type === 'pcs_reminder') {
        router.push('/(military)/pcs' as any);
      } else if (data?.type === 'event' && data?.eventId) {
        router.push(('/(military)/events/' + String(data.eventId)) as any);
      } else if (data?.type === 'payment') {
        router.push(
          (user?.role === 'service_provider'
            ? '/(service-provider)/bookings'
            : '/(military)/services/bookings') as any,
        );
      }
    });
    return () => sub.remove();
  }, [isAuthenticated, user?.role, router]);
}
