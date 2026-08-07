export interface Notification {
  id: string;
  icon: string;
  title: string;
  description: string;
  time: string;
  isNew: boolean;
  type?: string;
}

export interface NotificationSection {
  title: string;
  data: Notification[];
}