import { Conversation, ChatMessage, MessageFilter } from '../types/messaging.types';
export const MOCK_CONVERSATIONS: Conversation[] = [
  { id: 'pc-1', name: 'Rodriguez Family', initials: 'RF', lastMessage: 'Thank you for the update!', time: '2m', unreadCount: 1, isOnline: true, type: 'family' },
  { id: 'pc-2', name: 'Williams, Sarah', initials: 'WS', lastMessage: 'When is the next PCS orientation?', time: '18m', unreadCount: 0, type: 'family' },
  { id: 'pc-3', name: 'Davis, Michael', initials: 'DM', lastMessage: 'Got it, appreciate the quick response.', time: '1h', unreadCount: 0, type: 'family' },
  { id: 'pc-4', name: 'Housing Office', initials: 'HO', lastMessage: 'Your report has been escalated.', time: '1d', unreadCount: 1, type: 'support' },
  { id: 'pc-5', name: 'HouseOps Support', initials: 'HS', lastMessage: 'Your partner account is verified.', time: '3d', unreadCount: 0, type: 'support' },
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
export const FILTER_TABS: { id: MessageFilter; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'unread', label: 'Unread' }, { id: 'families', label: 'Families' }, { id: 'support', label: 'Support' }, { id: 'archived', label: 'Archived' },
];
