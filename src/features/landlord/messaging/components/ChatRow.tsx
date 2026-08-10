import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';
import { Conversation } from '../types/messaging.types';

interface Props {
  conversation: Conversation;
  onPress: () => void;
}

export default function ChatRow({ conversation, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.initials}>{conversation.initials}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
          <Text style={styles.name} numberOfLines={1}>{conversation.name}</Text>
          <Text style={styles.time}>{conversation.time}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={styles.preview} numberOfLines={1}>{conversation.lastMessage}</Text>
          {conversation.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
      {conversation.isOnline && <View style={styles.onlineDot} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.mutedBg },
  avatar: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  initials: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  name: { color: colors.textPrimary, fontSize: 15, fontWeight: '600', flex: 1 },
  time: { color: colors.textMuted, fontSize: 12, marginLeft: 8 },
  preview: { color: colors.textSecondary, fontSize: 13, flex: 1 },
  unreadBadge: { backgroundColor: colors.error, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  unreadText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success, marginLeft: 6 },
});