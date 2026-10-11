// src/features/military/messaging/screens/ChatScreen.tsx
// Route: app/(military)/messages/[conversationId]
import React from 'react';
import MessengerChatScreen from '@/features/messaging/components/MessengerChatScreen';

export default function ChatScreen() {
  return <MessengerChatScreen idParam="conversationId" />;
}
