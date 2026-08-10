export interface LandlordNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  type: 'inquiry' | 'property' | 'verification' | 'payment' | 'message';
}