// src/features/landlord/messaging/screens/LandlordChatScreen.tsx
// Route: app/(landlord)/messages/[id]
import React from 'react';
import MessengerChatScreen from '@/features/messaging/components/MessengerChatScreen';

export default function LandlordChatScreen() {
  return <MessengerChatScreen idParam="id" />;
}
