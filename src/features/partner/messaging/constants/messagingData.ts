import type { Conversation, ChatMessage, FilterTab } from '../types/messaging.types';

export const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'families', label: 'Families' },
  { id: 'support', label: 'Support' },
  { id: 'archived', label: 'Archived' },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'pc-1',
    participant: { name: 'Rodriguez Family', role: 'family', isOnline: true },
    lastMessage: 'Thank you for the update!',
    lastMessageTime: '2m ago',
    unreadCount: 1,
    category: 'families',
  },
  {
    id: 'pc-2',
    participant: { name: 'Williams, Sarah', role: 'family', isOnline: false },
    lastMessage: 'When is the next PCS orientation?',
    lastMessageTime: '18m ago',
    unreadCount: 0,
    category: 'families',
  },
  {
    id: 'pc-3',
    participant: { name: 'Davis, Michael', role: 'family', isOnline: false },
    lastMessage: 'Got it, appreciate the quick response.',
    lastMessageTime: '1h ago',
    unreadCount: 0,
    category: 'families',
  },
  {
    id: 'pc-4',
    participant: { name: 'Housing Office', role: 'support', isOnline: true },
    lastMessage: 'Your report has been escalated.',
    lastMessageTime: '1d ago',
    unreadCount: 1,
    category: 'support',
  },
  {
    id: 'pc-5',
    participant: { name: 'HouseOps Support', role: 'support', isOnline: false },
    lastMessage: 'Your partner account is verified.',
    lastMessageTime: '3d ago',
    unreadCount: 0,
    category: 'support',
  },
];

export const MOCK_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  'pc-1': [
    { id: 'm1', text: 'We need help with our housing situation.', sender: 'them', time: '10:00 AM' },
    { id: 'm2', text: "I'll look into this right away.", sender: 'me', time: '10:02 AM' },
    { id: 'm3', text: 'The HVAC issue has been reported to facilities.', sender: 'me', time: '10:05 AM' },
    { id: 'm4', text: 'Thank you for the update!', sender: 'them', time: '10:08 AM' },
  ],
  'pc-2': [
    { id: 'm1', text: 'Hi, when is the next PCS orientation?', sender: 'them', time: '9:30 AM' },
    { id: 'm2', text: 'The next one is scheduled for March 15 at 10 AM.', sender: 'me', time: '9:35 AM' },
    { id: 'm3', text: 'When is the next PCS orientation?', sender: 'them', time: '9:40 AM' },
  ],
};