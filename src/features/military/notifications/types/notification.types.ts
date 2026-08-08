export interface NotificationItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  time: string;
  isNew: boolean;
  type?: string;
}

export interface NotificationSectionData {
  title: string;
  data: NotificationItem[];     // ← Use the actual type name
}