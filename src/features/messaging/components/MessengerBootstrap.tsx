// Mount once inside <AppProviders>. Keeps the messaging socket alive while the
// user is signed in and wires up: live list refresh, typing, presence,
// notification refresh, voice calls and push registration.
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useAuth } from '@/shared/context/AuthContext';
import { messagingApi } from '../services/messagingApi';
import { notificationsApi } from '@/features/notifications/notificationsApi';
import {
  connectMessagingSocket,
  disconnectMessagingSocket,
  onMessagingConnect,
  onMessagingEvent,
  setAuthFailureHandler,
} from '../hooks/useMessagingSocket';
import { clearAllTyping, setTyping } from '../store/typingStore';
import { initCallManager } from '../calls/callManager';
import { usePushRegistration } from '../push/usePushRegistration';

export default function MessengerBootstrap() {
  const { isAuthenticated, user } = useAuth();
  const dispatch = useDispatch<any>();

  usePushRegistration();

  useEffect(() => {
    if (!isAuthenticated || !user?.id) return;
    // REALTIME_V2: one connection per signed-in user (re-made on account switch).
    setAuthFailureHandler(() => dispatch(notificationsApi.util.invalidateTags(['Notifications'])));
    connectMessagingSocket();

    const refreshConversations = () => dispatch(messagingApi.util.invalidateTags(['Conversation']));
    const refreshNotifications = () => dispatch(notificationsApi.util.invalidateTags(['Notifications']));

    const offs = [
      onMessagingEvent('message:new', (m) => {
        refreshConversations();
        if (m.senderId !== user?.id) refreshNotifications();
      }),
      onMessagingEvent('message:status', refreshConversations),
      onMessagingEvent('conversation:read', refreshConversations),
      onMessagingEvent('presence', refreshConversations),
      onMessagingEvent('typing', (t) => {
        if (t.userId !== user?.id) setTyping(t.conversationId, t.userId, t.isTyping);
      }),
      onMessagingConnect(refreshConversations),
      initCallManager(),
    ];
    return () => {
      offs.forEach((o) => o());
      clearAllTyping();
      setAuthFailureHandler(null);
      disconnectMessagingSocket();
    };
  }, [isAuthenticated, user?.id, dispatch]);

  return null;
}
