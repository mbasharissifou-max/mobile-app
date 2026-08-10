export type MessageFilter = 'all' | 'unread' | 'families' | 'support' | 'archived';
export interface Conversation { id: string; name: string; initials: string; lastMessage: string; time: string; unreadCount: number; isOnline?: boolean; type: 'family' | 'support' | 'staff'; }
export interface ChatMessage { id: string; text: string; sender: 'me' | 'them'; time: string; }
