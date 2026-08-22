// src/features/landlord/messaging/components/MessageInput.tsx
import React from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../shared/theme';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onAttach?: () => void;
}

export default function MessageInput({ value, onChangeText, onSend, onAttach }: Props) {
  const canSend = value.trim().length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.inputBar}>
        {/* Attachment Button */}
        <Pressable onPress={onAttach} hitSlop={8} style={styles.iconButton}>
          <Ionicons name="attach-outline" size={22} color={colors.textSecondary} />
        </Pressable>

        {/* Text Input */}
        <TextInput
          style={styles.input}
          placeholder="Type a message…"
          placeholderTextColor={colors.textSecondary}
          value={value}
          onChangeText={onChangeText}
          multiline
          maxLength={500}
        />

        {/* Send Button */}
        <Pressable
          onPress={onSend}
          disabled={!canSend}
          hitSlop={8}
          style={[styles.sendButton, canSend && styles.sendButtonActive]}
        >
          <Ionicons
            name="send"
            size={18}
            color={canSend ? '#FFFFFF' : colors.textSecondary}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  
  
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.12)',
    borderRadius: 24,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: colors.primary,
  },
});