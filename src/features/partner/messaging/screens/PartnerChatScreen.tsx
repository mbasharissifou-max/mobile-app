// src/features/partner/messaging/screens/PartnerChatScreen.tsx
// Route: app/(partner)/messages/[id]
import React from 'react';
import MessengerChatScreen from '@/features/messaging/components/MessengerChatScreen';

export default function PartnerChatScreen() {
  return <MessengerChatScreen idParam="id" />;
}
