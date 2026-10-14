export interface Participant {
  name: string;
  role: 'landlord' | 'base_partner' | 'support' | 'military_family';
  avatar?: string;
  isOnline: boolean;
}

export interface Conversation {
  id: string;
  participant: Participant;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  category: MessageFilter;
}

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  senderId: string;
  timestamp: string;
  type: 'text' | 'file';
  fileName?: string;
  fileSize?: string;
  isRead: boolean;
}

export type MessageFilter = 'all' | 'unread' | 'landlords' | 'base_partners' | 'support' | 'archived';

export interface FilterTab {
  id: MessageFilter;
  label: string;
}