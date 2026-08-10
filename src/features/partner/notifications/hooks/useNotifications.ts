import { useState } from 'react';
import { MOCK_PARTNER_NOTIFICATIONS } from '../constants/notificationData';
import { PartnerNotification } from '../types/notification.types';
export function useNotifications() {
  const [notifications, setNotifications] = useState<PartnerNotification[]>(MOCK_PARTNER_NOTIFICATIONS);
  const markAsRead = (id: string) => { setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n)); };
  const markAllRead = () => { setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true }))); };
  return { notifications, markAsRead, markAllRead, loading: false, error: null as string | null, refetch: () => {} };
}
