// A location input with address suggestions (Geoapify autocomplete) shown right under it.
// Typing freely always works; if no EXPO_PUBLIC_GEOAPIFY_API_KEY is set there are simply no suggestions.
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDebounce } from '../../../../shared/hooks/useDebounce';

const KEY = process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY;

interface Suggestion {
  id: string;
  main: string;
  secondary: string;
  full: string;
}

async function search(text: string, signal: AbortSignal): Promise<Suggestion[]> {
  if (!KEY) return [];
  const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(text)}&limit=5&apiKey=${KEY}`;
  const res = await fetch(url, { signal });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    features?: { properties: { place_id?: string; name?: string; formatted: string; address_line2?: string } }[];
  };
  return (data.features ?? []).map((f, i) => ({
    id: f.properties.place_id ?? String(i),
    main: f.properties.name ?? f.properties.formatted.split(',')[0],
    secondary: f.properties.address_line2 ?? f.properties.formatted,
    full: f.properties.formatted,
  }));
}

export default function LocationField({
  label,
  required,
  value,
  onChangeText,
  placeholder,
  error,
  style,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  error?: string;
  style?: object;
}) {
  const [focused, setFocused] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [items, setItems] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const debounced = useDebounce(value, 350);

  useEffect(() => {
    if (!focused || debounced.trim().length < 3 || debounced === picked) {
      setItems([]);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    search(debounced.trim(), controller.signal)
      .then((r) => setItems(r))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [debounced, focused, picked]);

  return (
    <View style={style}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.star}> *</Text> : null}
      </Text>
      <View style={[styles.inputWrap, !!error && styles.inputWrapError]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(v) => {
            setPicked(null);
            onChangeText(v);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder={placeholder}
          placeholderTextColor="rgba(29, 41, 61, 0.5)"
          maxLength={200}
          autoCorrect={false}
        />
        {loading ? <ActivityIndicator size="small" color="#163B73" /> : null}
      </View>
      {focused && items.length > 0 ? (
        <View style={styles.list}>
          {items.map((s, i) => (
            <Pressable
              key={s.id}
              style={[styles.row, i > 0 && styles.rowBorder]}
              onPress={() => {
                setPicked(s.full);
                onChangeText(s.full.slice(0, 200));
                setItems([]);
              }}
            >
              <Ionicons name="location-outline" size={16} color="#6B7C93" />
              <View style={styles.rowText}>
                <Text numberOfLines={1} style={styles.main}>{s.main}</Text>
                <Text numberOfLines={1} style={styles.secondary}>{s.secondary}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 10, fontFamily: 'Inter_700Bold', letterSpacing: 0.25, textTransform: 'uppercase', color: '#90A1B9', marginBottom: 9 },
  star: { color: '#EF4444' },
  inputWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(248, 250, 252, 0.8)', borderRadius: 20, paddingHorizontal: 12, borderWidth: 1, borderColor: 'transparent' },
  inputWrapError: { borderColor: '#EF4444' },
  input: { flex: 1, paddingVertical: 10, fontSize: 13, fontFamily: 'Inter_400Regular', color: '#1D293D' },
  list: { marginTop: 6, backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#F1F5F9', overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  rowBorder: { borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  rowText: { flex: 1 },
  main: { fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#163B73' },
  secondary: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#6B7C93' },
  error: { marginTop: 6, fontSize: 11, color: '#EF4444', fontFamily: 'Inter_500Medium' },
});
