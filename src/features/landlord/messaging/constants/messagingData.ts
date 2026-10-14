import type { Conversation, ChatMessage, FilterTab } from '../types/messaging.types';

export const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'military', label: 'Military' },
  { id: 'support', label: 'Support' },
  { id: 'archived', label: 'Archived' },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participant: { name: 'Sgt. Marcus Williams', role: 'military_family', isOnline: true },
    lastMessage: 'Looking forward to the viewing this weekend!',
    lastMessageTime: '2h ago',
    unreadCount: 2,
    category: 'military',
  },
  {
    id: 'conv-2',
    participant: { name: 'Cpl. Sarah Chen', role: 'military_family', isOnline: false },
    lastMessage: "We're a military family with one child, relocating...",
    lastMessageTime: '5h ago',
    unreadCount: 0,
    category: 'military',
  },
  {
    id: 'conv-3',
    participant: { name: 'Col. Robert Hayes', role: 'military_family', isOnline: false },
    lastMessage: "Let's coordinate on the Fort Bragg listings.",
    lastMessageTime: '1d ago',
    unreadCount: 0,
    category: 'military',
  },
  {
    id: 'conv-4',
    participant: { name: 'HouseOps Support', role: 'support', isOnline: true },
    lastMessage: 'Your verification is under review.',
    lastMessageTime: '2d ago',
    unreadCount: 1,
    category: 'support',
  },
  {
    id: 'conv-5',
    participant: { name: 'Fort Bragg Housing', role: 'support', isOnline: false },
    lastMessage: 'Event registration confirmed!',
    lastMessageTime: '3d ago',
    unreadCount: 0,
    category: 'support',
  },
];

export const MOCK_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  'conv-1': [
    { id: 'm1', text: 'Hello! I saw your listing for Lakewood Family Home.', sender: 'them', time: '10:30 AM' },
    { id: 'm2', text: 'Welcome! The home is available starting Jul 15.', sender: 'me', time: '10:32 AM' },
    { id: 'm3', text: "Great! We're relocating from Fort Hood.", sender: 'them', time: '10:35 AM' },
    { id: 'm4', text: "I've checked availability for a viewing this weekend.", sender: 'me', time: '10:38 AM' },
    { id: 'm5', text: 'Looking forward to the viewing this weekend!', sender: 'them', time: '10:40 AM' },
  ],
  'conv-2': [
    { id: 'm1', text: "Hi, we're interested in Sunset Ridge Apartments.", sender: 'them', time: '2:00 PM' },
    { id: 'm2', text: "Of course! It's a 3bed/2bath with great amenities.", sender: 'me', time: '2:05 PM' },
    { id: 'm3', text: "We're a military family with one child, relocating...", sender: 'them', time: '2:10 PM' },
  ],
};