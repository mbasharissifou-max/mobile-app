import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/shared/theme/colors';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSearchInstallationsQuery, type ApiInstallation } from './installationsApi';

interface Props {
  visible: boolean;
  title: string;
  selectedId?: string | null;
  onSelect: (installation: ApiInstallation | null) => void;
  onClose: () => void;
  /** Show a "Clear selection" row when something is selected. */
  allowClear?: boolean;
}

export function InstallationPickerModal({ visible, title, selectedId, onSelect, onClose, allowClear = true }: Props) {
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search, 300);
  const { data, isFetching, isError, refetch } = useSearchInstallationsQuery({ search: debounced }, { skip: !visible });
  const items = data?.items ?? [];

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={24} color={colors.textPrimary} />
            </Pressable>
          </View>
          <TextInput
            style={styles.search}
            value={search}
            onChangeText={setSearch}
            placeholder="Search by base name or city"
            placeholderTextColor={colors.textSecondary}
            autoCorrect={false}
          />
          {isFetching && items.length === 0 ? <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} /> : null}
          {isError ? (
            <Pressable onPress={() => refetch()}>
              <Text style={styles.hint}>Could not load installations. Tap to retry.</Text>
            </Pressable>
          ) : null}
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            keyboardShouldPersistTaps="handled"
            style={{ maxHeight: 380 }}
            ListHeaderComponent={
              allowClear && selectedId ? (
                <Pressable style={styles.row} onPress={() => onSelect(null)}>
                  <Text style={[styles.rowName, { color: colors.error }]}>Clear selection</Text>
                </Pressable>
              ) : null
            }
            ListEmptyComponent={
              !isFetching && !isError ? <Text style={styles.hint}>No installations found.</Text> : null
            }
            renderItem={({ item }) => (
              <Pressable style={styles.row} onPress={() => onSelect(item)}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowName, item.id === selectedId && styles.rowActive]}>{item.name}</Text>
                  <Text style={styles.rowSub}>{item.city}</Text>
                </View>
                {item.id === selectedId ? <Ionicons name="checkmark" size={20} color={colors.primary} /> : null}
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  search: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  hint: { textAlign: 'center', color: colors.textSecondary, paddingVertical: 20, fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  rowName: { fontSize: 15, fontFamily: 'Inter_500Medium', color: colors.textPrimary },
  rowActive: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
  rowSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
