import React from 'react';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import type { ApiUserSearchResult } from '../services/messagingApi';

export default function UserSearchResultRow({
  user,
  onPress,
}: {
  user: ApiUserSearchResult;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      {user.avatarUrl ? (
        <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarInitial}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.role}>{user.role?.replace('_', ' ')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  avatarFallback: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { fontSize: 16, fontWeight: '600', color: '#4A5568' },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: '#1A202C' },
  role: { fontSize: 13, color: '#718096', textTransform: 'capitalize', marginTop: 2 },
});