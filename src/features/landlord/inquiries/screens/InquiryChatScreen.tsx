import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';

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

export default function InquiryChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = { id: `m${Date.now()}`, text: input.trim(), sender: 'landlord', time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    // Fake reply
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: `m${Date.now()}`, text: 'Thanks for the update! Looking forward to hearing from you.', sender: 'tenant', time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }]);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isLandlord = item.sender === 'landlord';
    if (item.isAttachment) {
      return (
        <View style={{ alignItems: isLandlord ? 'flex-end' : 'flex-start', marginBottom: 8, paddingHorizontal: 16 }}>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.surfaceWarm, padding: 12, borderRadius: 14, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }} onPress={() => {}}>
            <Ionicons name="document-outline" size={20} color={colors.primary} />
            <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '500' }}>{item.text}</Text>
          </Pressable>
        </View>
      );
    }
    return (
      <View style={{ alignItems: isLandlord ? 'flex-end' : 'flex-start', marginBottom: 8, paddingHorizontal: 16 }}>
        {isLandlord ? (
          <LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 12, borderRadius: 18, borderBottomRightRadius: 4, maxWidth: '80%' }}>
            <Text style={{ color: '#FFFFFF', fontSize: 14 }}>{item.text}</Text>
          </LinearGradient>
        ) : (
          <View style={{ backgroundColor: colors.surfaceWarm, padding: 12, borderRadius: 18, borderBottomLeftRadius: 4, maxWidth: '80%', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
            <Text style={{ color: colors.textPrimary, fontSize: 14 }}>{item.text}</Text>
          </View>
        )}
        <Text style={{ color: colors.textMuted, fontSize: 10, marginTop: 2 }}>{item.time}</Text>
      </View>
    );
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <View style={{ paddingTop: insets.top, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg }}>
        <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700' }}>Sgt. Marcus Williams</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success }} />
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Online</Text>
          </View>
        </View>
        <View style={{ backgroundColor: colors.primaryLight + '22', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }}>
          <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '600' }}>Lakewood Home</Text>
        </View>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList ref={flatListRef} data={messages} keyExtractor={(m) => m.id} renderItem={renderMessage} contentContainerStyle={{ paddingTop: 12, paddingBottom: 12 }} showsVerticalScrollIndicator={false} />
        {isTyping && (
          <View style={{ paddingHorizontal: 16, marginBottom: 4 }}>
            <View style={{ backgroundColor: colors.surfaceWarm, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, alignSelf: 'flex-start', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }}>
              <Text style={{ color: colors.textMuted, fontSize: 12, fontStyle: 'italic' }}>Typing...</Text>
            </View>
          </View>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, gap: 8, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: colors.mutedBg }}>
          <TextInput value={input} onChangeText={setInput} placeholder="Type a message..." placeholderTextColor={colors.textMuted} style={{ flex: 1, backgroundColor: colors.surfaceAlt, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: colors.textPrimary }} />
          <Pressable onPress={sendMessage} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="send" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}