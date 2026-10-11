import React from 'react';
import { Text } from 'react-native';
import { useIsTyping } from '../store/typingStore';

/**
 * Drop-in replacement for the `{lastMessage}` text inside a conversation row:
 * shows "typing…" while the other person is typing in that conversation.
 */
export default function LastMessagePreview({
  conversationId,
  text,
}: {
  conversationId: string;
  text: string;
}) {
  const typing = useIsTyping(conversationId);
  if (typing) {
    return <Text style={{ color: '#275DAD', fontStyle: 'italic', fontWeight: '600' }}>typing…</Text>;
  }
  return <>{text}</>;
}
