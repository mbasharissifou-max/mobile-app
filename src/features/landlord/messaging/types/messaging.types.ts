export type MessageFilter = 'all' | 'unread' | 'tenants' | 'support' | 'archived';

export interface Conversation {
  id: string;
  name: string;
  initials: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  isOnline?: boolean;
  type: 'tenant' | 'landlord' | 'support';
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
}