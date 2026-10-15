// src/features/landlord/profile/components/business-profile/BusinessAboutCard.tsx

import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

interface Props {
  text: string;
  editing?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

export function BusinessAboutCard({ text, editing = false, value = '', onChange }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>About</Text>
      {editing ? (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          multiline
          textAlignVertical="top"
          placeholder="Tell military families about your business"
          placeholderTextColor="rgba(26,42,58,0.4)"
        />
      ) : (
        <Text style={styles.description}>{text}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 6,
  },
  title: { fontSize: 14, lineHeight: 20, fontWeight: '700', color: '#1A2A3A' },
  description: { marginTop: 8, fontSize: 14, lineHeight: 23, fontWeight: '400', color: '#6B7FA3' },
  input: {
    marginTop: 8,
    minHeight: 110,
    borderWidth: 1,
    borderColor: 'rgba(22,59,115,0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    lineHeight: 20,
    color: '#1A2A3A',
    backgroundColor: '#F8FAFD',
  },
});
