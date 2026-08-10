import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../../../shared/theme';
import { ChatMessage } from '../types/messaging.types';

interface Props { message: ChatMessage; }

export default function MessageBubble({ message }: Props) {
  const isMe = message.sender === 'me';
  return (
    <View style={{ alignItems: isMe ? 'flex-end' : 'flex-start', marginBottom: 8, paddingHorizontal: 16 }}>
      {isMe ? (
        <LinearGradient colors={[colors.primary, colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.bubble, { borderBottomRightRadius: 4 }]}>
          <Text style={[styles.text, { color: '#FFFFFF' }]}>{message.text}</Text>
        </LinearGradient>
      ) : (
        <View style={[styles.bubble, { borderBottomLeftRadius: 4, backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' }]}>
          <Text style={[styles.text, { color: colors.textPrimary }]}>{message.text}</Text>
        </View>
      )}
      <Text style={styles.time}>{message.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { padding: 12, borderRadius: 18, maxWidth: '80%' },
  text: { fontSize: 14 },
  time: { color: colors.textMuted, fontSize: 10, marginTop: 2 },
});