import React from 'react';

import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useToast,
} from '@/shared/hooks/useToast';

interface AIInputProps {
  value: string;

  onChangeText:
    (text: string) => void;

  onSend: () => void;
}

export function AIInput({
  value,
  onChangeText,
  onSend,
}: AIInputProps) {
  const toast = useToast();

  const canSend =
    value.trim().length > 0;

  const handleSend = () => {
    if (!canSend) {
      return;
    }

    onSend();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputBar}>
        {/* ATTACHMENT */}
        <Pressable
          hitSlop={8}
          onPress={() =>
            toast.info(
              'File attachments coming soon'
            )
          }
          style={({ pressed }) => [
            styles.iconButton,

            pressed &&
              styles.pressed,
          ]}
        >
          <Ionicons
            name="attach-outline"
            size={20}
            color="#9CA3AF"
          />
        </Pressable>

        {/* TEXT INPUT */}
        <TextInput
          style={styles.input}

          placeholder="Ask HouseOps AI..."

          placeholderTextColor={
            '#99A1AF'
          }

          value={value}

          onChangeText={
            onChangeText
          }

          multiline

          maxLength={500}

          textAlignVertical="center"

          returnKeyType="default"
        />

        {/* MICROPHONE */}
        <Pressable
          hitSlop={8}
          onPress={() =>
            toast.info(
              'Voice input coming soon'
            )
          }
          style={({ pressed }) => [
            styles.iconButton,

            pressed &&
              styles.pressed,
          ]}
        >
          <Ionicons
            name="mic-outline"
            size={19}
            color="#9CA3AF"
          />
        </Pressable>

        {/* SEND */}
        <Pressable
          onPress={handleSend}

          disabled={!canSend}

          hitSlop={6}

          style={({ pressed }) => [
            styles.sendWrapper,

            !canSend &&
              styles.sendDisabled,

            pressed &&
              canSend &&
              styles.pressed,
          ]}
        >
          <LinearGradient
            colors={[
              '#163B73',
              '#275DAD',
            ]}
            start={{
              x: 0,
              y: 0,
            }}
            end={{
              x: 1,
              y: 1,
            }}
            style={
              styles.sendButton
            }
          >
            <Ionicons
              name="send"
              size={18}
              color="#FFFFFF"
            />
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      paddingHorizontal: 20,
      paddingBottom: 8,

      backgroundColor:
        'transparent',
    },

    inputBar: {
      minHeight: 58,

      padding: 8,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 8,

      borderRadius: 20,

      backgroundColor:
        '#ffffff',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.80)',

      shadowColor:
        '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.08,
      shadowRadius: 32,

      elevation: 4,
    },

    iconButton: {
      width: 40,
      height: 40,

      borderRadius: 12,

      justifyContent: 'center',
      alignItems: 'center',
    },

    input: {
      flex: 1,

      minWidth: 0,

      minHeight: 37,
      maxHeight: 90,

      paddingVertical: 8,

      fontFamily:
        'Inter_400Regular',

      fontSize: 14,
      lineHeight: 18,

      color: '#0D1B2E',
    },

    sendWrapper: {
      width: 40,
      height: 40,

      borderRadius: 14,

      overflow: 'hidden',
    },

    sendButton: {
      width: 40,
      height: 40,

      borderRadius: 14,

      justifyContent: 'center',
      alignItems: 'center',
    },

    sendDisabled: {
      opacity: 0.5,
    },

    pressed: {
      opacity: 0.7,
    },
  });