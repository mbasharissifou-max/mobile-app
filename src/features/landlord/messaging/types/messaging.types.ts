export type MessageFilter = 'all' | 'unread' | 'tenants' | 'support' | 'archived';

export interface Participant {
  name: string;
  role: 'military' | 'support';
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

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'them';
  time: string;
}

export interface FilterTab {
  id: MessageFilter;
  label: string;
}