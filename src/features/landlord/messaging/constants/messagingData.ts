import { Conversation, ChatMessage } from '../types/messaging.types';

export const MOCK_CONVERSATIONS: Conversation[] = [
  { id: 'conv-1', name: 'Sgt. Marcus Williams', initials: 'MW', lastMessage: "Looking forward to the viewing this weekend!", time: '2h', unreadCount: 2, isOnline: true, type: 'tenant' },
  { id: 'conv-2', name: 'Cpl. Sarah Chen', initials: 'SC', lastMessage: "We're a military family with one child, relocating...", time: '5h', unreadCount: 0, type: 'tenant' },
  { id: 'conv-3', name: 'Col. Robert Hayes', initials: 'RH', lastMessage: "Let's coordinate on the Fort Bragg listings.", time: '1d', unreadCount: 0, type: 'landlord' },
  { id: 'conv-4', name: 'HouseOps Support', initials: 'HO', lastMessage: 'Your verification is under review.', time: '2d', unreadCount: 1, type: 'support' },
  { id: 'conv-5', name: 'Fort Bragg Housing', initials: 'FB', lastMessage: 'Event registration confirmed!', time: '3d', unreadCount: 0, type: 'support' },
];

export const MOCK_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  'conv-1': [
    { id: 'm1', text: 'Hello! I saw your listing for Lakewood Family Home.', sender: 'them', time: '10:30 AM' },
    { id: 'm2', text: 'Welcome! The home is available starting Jul 15.', sender: 'me', time: '10:32 AM' },
    { id: 'm3', text: "Great! We're relocating from Fort Hood.", sender: 'them', time: '10:35 AM' },
    { id: 'm4', text: "I've checked availability for a viewing this weekend.", sender: 'me', time: '10:38 AM' },
    { id: 'm5', text: "Looking forward to the viewing this weekend!", sender: 'them', time: '10:40 AM' },
  ],
  'conv-2': [
    { id: 'm1', text: "Hi, we're interested in Sunset Ridge Apartments.", sender: 'them', time: '2:00 PM' },
    { id: 'm2', text: "Of course! It's a 3bed/2bath with great amenities.", sender: 'me', time: '2:05 PM' },
    { id: 'm3', text: "We're a military family with one child, relocating...", sender: 'them', time: '2:10 PM' },
  ],
};

// line 82 — change ./types to ../types
export const FILTER_TABS: { id: import('../types/messaging.types').MessageFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'tenants', label: 'Tenants' },
  { id: 'support', label: 'Support' },
  { id: 'archived', label: 'Archived' },
];