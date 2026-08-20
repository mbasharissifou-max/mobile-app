// src/features/landlord/inquiries/screens/InquiryChatScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../../shared/theme';
import MessageInput from '../../messaging/components/MessageInput';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'landlord' | 'tenant';
  time: string;
  isAttachment?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'm1', text: 'Hello! I saw your listing for Lakewood Family Home. We are relocating from Fort Hood with our family of 4.', sender: 'tenant', time: '10:30 AM' },
  { id: 'm2', text: 'Welcome! The home is available starting Jul 15. Would you like to schedule a viewing?', sender: 'landlord', time: '10:32 AM' },
  { id: 'm3', text: "Yes, that would be great. Also, I've attached my BAH approval letter for your reference.", sender: 'tenant', time: '10:35 AM' },
  { id: 'm4', text: 'BAH_Approval_Letter.pdf · 1.1 MB', sender: 'tenant', time: '10:35 AM', isAttachment: true },
  { id: 'm5', text: "Got it, thanks! Let me check availability for a viewing this weekend.", sender: 'landlord', time: '10:38 AM' },
];

const PARTICIPANT_NAME = 'Sgt. Marcus Williams';
const IS_ONLINE = true;

export default function InquiryChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const initials = PARTICIPANT_NAME.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      text: input.trim(),
      sender: 'landlord',
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m${Date.now()}`,
          text: 'Thanks for the update! Looking forward to hearing from you.',
          sender: 'tenant',
          time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isMe = item.sender === 'landlord';
    if (item.isAttachment) {
      return (
        <View style={{ alignItems: isMe ? 'flex-end' : 'flex-start', marginBottom: 8, paddingHorizontal: 16 }}>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 14, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
            <Ionicons name="document-outline" size={20} color={colors.primary} />
            <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '500' }}>{item.text}</Text>
          </Pressable>
        </View>
      );
    }
    return (
      <View style={{ alignItems: isMe ? 'flex-end' : 'flex-start', marginBottom: 8, paddingHorizontal: 16 }}>
        {isMe ? (
          <LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 12, borderRadius: 18, borderBottomRightRadius: 4, maxWidth: '80%' }}>
            <Text style={{ color: '#FFFFFF', fontSize: 14 }}>{item.text}</Text>
          </LinearGradient>
        ) : (
          <View style={{ backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 18, borderBottomLeftRadius: 4, maxWidth: '80%', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
            <Text style={{ color: colors.textPrimary, fontSize: 14 }}>{item.text}</Text>
          </View>
        )}
        <Text style={{ color: colors.textMuted, fontSize: 10, marginTop: 2 }}>{item.time}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.replace('/(landlord)/inquiries')} hitSlop={8} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            {IS_ONLINE && <View style={styles.onlineDot} />}
          </View>
          <Text style={styles.headerName} numberOfLines={1}>{PARTICIPANT_NAME}</Text>
        </View>
        <Pressable hitSlop={8} style={styles.headerBtn}>
          <Ionicons name="call-outline" size={22} color={colors.textPrimary} />
        </Pressable>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        ListFooterComponent={
          isTyping ? (
            <View style={{ paddingHorizontal: 16, marginBottom: 4 }}>
              <View style={{ backgroundColor: colors.surfaceWarm, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, alignSelf: 'flex-start', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
                <Text style={{ color: colors.textMuted, fontSize: 12, fontStyle: 'italic' }}>Typing...</Text>
              </View>
            </View>
          ) : null
        }
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        inverted
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() =>
          flatListRef.current?.scrollToOffset({ offset: 0, animated: false })
        }
      />

     <View style={[styles.inputWrapper, { paddingBottom: insets.bottom + 8 }]}>
  <MessageInput
    value={input}
    onChangeText={setInput}
    onSend={sendMessage}
    onAttach={() => {}}
  />
</View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#F5F5F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  headerBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerCenter: { flex: 1, alignItems: 'center', gap: 4 },
  avatarRow: { position: 'relative' },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 12, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: '#22C55E', borderWidth: 2, borderColor: '#FFFFFF' },
  headerName: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  messagesContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  inputWrapper: { backgroundColor: colors.background || '#F5F5F0' },
});