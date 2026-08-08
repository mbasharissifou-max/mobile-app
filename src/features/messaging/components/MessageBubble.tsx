import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import type { Message } from '../types/messaging.types';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  onFilePress?: () => void;
}

export function MessageBubble({ message, isOwn, onFilePress }: MessageBubbleProps) {
  if (message.type === 'file') {
    return (
      <View style={[styles.row, isOwn ? styles.rowOwn : styles.rowOther]}>
        <Pressable
          style={[styles.fileCard, isOwn ? styles.fileCardOwn : styles.fileCardOther]}
          onPress={onFilePress}
        >
          <Ionicons
            name="document-text"
            size={20}
            color={isOwn ? '#FFFFFF' : colors.primary}
          />
          <View style={styles.fileInfo}>
            <Text
              style={[styles.fileName, isOwn ? styles.textOwn : styles.textOther]}
              numberOfLines={1}
            >
              {message.fileName}
            </Text>
            {message.fileSize && (
              <Text style={[styles.fileSize, isOwn ? styles.textOwnSubtle : styles.textOtherSubtle]}>
                {message.fileSize}
              </Text>
            )}
          </View>
        </Pressable>
        <Text style={[styles.timestamp, isOwn ? styles.timestampOwn : styles.timestampOther]}>
          {message.timestamp}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.row, isOwn ? styles.rowOwn : styles.rowOther]}>
      <View style={[styles.bubble, isOwn ? styles.bubbleOwn : styles.bubbleOther]}>
        <Text style={[styles.bubbleText, isOwn ? styles.textOwn : styles.textOther]}>
          {message.content}
        </Text>
      </View>
      <Text style={[styles.timestamp, isOwn ? styles.timestampOwn : styles.timestampOther]}>
        {message.timestamp}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: 12,
    maxWidth: '80%',
  },
  rowOwn: {
    alignSelf: 'flex-end',
  },
  rowOther: {
    alignSelf: 'flex-start',
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bubbleOwn: {
    backgroundColor: colors.primary,
  },
  bubbleOther: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  bubbleText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    lineHeight: 21,
  },
  textOwn: {
    color: '#FFFFFF',
  },
  textOther: {
    color: colors.textPrimary,
  },
  textOwnSubtle: {
    color: 'rgba(255,255,255,0.7)',
  },
  textOtherSubtle: {
    color: colors.textSecondary,
  },
  timestamp: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  timestampOwn: {
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'right',
  },
  timestampOther: {
    color: colors.textSecondary,
  },
  fileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  fileCardOwn: {
    backgroundColor: colors.primary,
  },
  fileCardOther: {
    backgroundColor: colors.surfaceWarm,
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  fileInfo: {
    flex: 1,
    gap: 2,
  },
  fileName: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  fileSize: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
});