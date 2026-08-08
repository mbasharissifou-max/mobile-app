import { NOTIFICATION_SECTIONS } from '../constants/notificationData';

export function useNotifications() {
  return {
    data: NOTIFICATION_SECTIONS,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}