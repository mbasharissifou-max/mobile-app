import { useState } from 'react';
import { NOTIFICATION_SECTIONS } from '../constants/notificationData';
import { NotificationSectionData } from '../types/notification.types';

export function useNotifications() {
  const [sections, setSections] = useState<NotificationSectionData[]>(NOTIFICATION_SECTIONS);

  const markAsRead = (id: string) => {
    setSections((prev) =>
      prev.map((section) => ({
        ...section,
        data: section.data.map((n) => (n.id === id ? { ...n, isNew: false } : n)),
      }))
    );
  };

  const markAllRead = () => {
    setSections((prev) =>
      prev.map((section) => ({
        ...section,
        data: section.data.map((n) => ({ ...n, isNew: false })),
      }))
    );
  };

  const hasUnread = sections.some((s) => s.data.some((n) => n.isNew));

  return {
    data: sections,
    loading: false,
    error: null as string | null,
    refetch: () => {},
    markAsRead,
    markAllRead,
    hasUnread,
  };
}