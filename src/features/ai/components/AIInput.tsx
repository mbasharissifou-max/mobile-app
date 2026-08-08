import React from 'react';
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import { useToast } from '@/shared/hooks/useToast';

interface AIInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
}

export function AIInput({ value, onChangeText, onSend }: AIInputProps) {
  const toast = useToast();
  const canSend = value.trim().length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.inputBar}>
        {/* Mic Button */}
        <Pressable
          hitSlop={8}
          style={styles.iconButton}
          onPress={() => toast.info('Voice input coming soon')}
        >
          <Ionicons name="mic-outline" size={20} color={colors.textSecondary} />
        </Pressable>

        {/* Text Input */}
        <TextInput
          style={styles.input}
          placeholder="Ask anything about your PCS move…"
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
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,08)',
    borderRadius: 24,
    paddingHorizontal: 6,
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