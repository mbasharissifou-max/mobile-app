import { useState } from 'react';
import { MOCK_LANDLORD_NOTIFICATIONS } from '../constants/notificationData';
import { LandlordNotification } from '../types/notification.types';

export function useNotifications() {
  const [notifications, setNotifications] = useState<LandlordNotification[]>(MOCK_LANDLORD_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return {
    notifications,
    markAsRead,
    markAllRead,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}