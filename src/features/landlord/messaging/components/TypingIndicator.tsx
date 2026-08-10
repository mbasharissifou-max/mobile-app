import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../shared/theme';

export default function TypingIndicator() {
  return (
    <View style={{ paddingHorizontal: 16, marginBottom: 4 }}>
      <View style={styles.bubble}>
        <Text style={styles.text}>Typing...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { backgroundColor: colors.surfaceWarm, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, alignSelf: 'flex-start', borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)' },
  text: { color: colors.textMuted, fontSize: 12, fontStyle: 'italic' as const },
});