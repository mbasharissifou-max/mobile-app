export interface LandlordNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  /** Screen that holds the source of this notification (null = nothing to open). */
  route?: string | null;
  type: 'inquiry' | 'property' | 'verification' | 'payment' | 'message';
}