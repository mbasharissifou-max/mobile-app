export interface NotificationItem {
  id: string;
  icon: string; // Emoji
  title: string;
  description: string;
  time: string;
  isNew: boolean; // Determines if it has the thick left border and blue dot
}

export interface NotificationSection {
  title: string;
  data: NotificationItem[];
}