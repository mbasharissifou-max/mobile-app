// src/features/landlord/inquiries/screens/InquiryChatScreen.tsx
// Route: app/(landlord)/inquiries/chat/[id]  (id = the inquiry's conversationId)
// Uses the same real, Messenger-style chat as the Messages tab.
import React from 'react';
import MessengerChatScreen from '@/features/messaging/components/MessengerChatScreen';

export default function InquiryChatScreen() {
  return <MessengerChatScreen idParam="id" />;
}
