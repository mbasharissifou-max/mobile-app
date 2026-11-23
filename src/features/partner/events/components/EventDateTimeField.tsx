// src/features/partner/events/components/EventDateTimeField.tsx
//
// A tappable field that opens the phone's real date or time picker.
// Same approach as jobs/components/DateField.tsx:
//   - Android: the native picker is already a dialog, so it opens/closes itself.
//   - iOS: the spinner is hosted in our own Modal with Cancel / Done buttons.
//
// `value` is a Date (or null = nothing picked yet). In "date" mode only the day
// matters, in "time" mode only the hours/minutes — the screen combines them.

import React, { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { CustomCalendar } from '@/features/auth/components/CustomCalendar';

interface Props {
  label: string;
  required?: boolean;
  mode: 'date' | 'time';
  value: Date | null;
  onChange: (value: Date) => void;
  placeholder?: string;
  /** Earliest selectable day (date mode only). */
  minimumDate?: Date;
  error?: string;
  style?: object;
}

export function formatEventDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatEventTime(d: Date): string {
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export default function EventDateTimeField({
  label,
  required,
  mode,
  value,
  onChange,
  placeholder,
  minimumDate,
  error,
  style,
}: Props) {
  const [open, setOpen] = useState(false);
  // iOS: hold the spinner's value until the user taps Done.
  const [draft, setDraft] = useState<Date>(new Date());

  const openPicker = () => {
    setDraft(value ?? new Date());
    setOpen(true);
  };

  const handleAndroid = (event: { type: string }, date?: Date) => {
    setOpen(false);
    if (event.type === 'set' && date) onChange(date);
  };

  const shown = value ? (mode === 'date' ? formatEventDate(value) : formatEventTime(value)) : '';

  return (
    <View style={style}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.star}> *</Text> : null}
      </Text>

      <Pressable
        style={[styles.field, !!error && styles.fieldError]}
        onPress={openPicker}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text style={[styles.text, !shown && styles.placeholder]} numberOfLines={1}>
          {shown || placeholder || (mode === 'date' ? 'Select date' : 'Select time')}
        </Text>
        <Ionicons
          name={mode === 'date' ? 'calendar-outline' : 'time-outline'}
          size={16}
          color="#90A1B9"
        />
      </Pressable>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {mode === 'date' ? (
        <CustomCalendar
          visible={open}
          onClose={() => setOpen(false)}
          selectedDate={value}
          onSelectDate={(picked) => {
            const next = value ? new Date(value) : new Date();
            next.setFullYear(picked.getFullYear(), picked.getMonth(), picked.getDate());
            onChange(next);
            setOpen(false);
          }}
          minimumDate={minimumDate}
        />
      ) : (
        <>
          {open && Platform.OS === 'android' && (
            <DateTimePicker
              value={value ?? new Date()}
              mode="time"
              is24Hour={false}
              display="default"
              onChange={handleAndroid}
            />
          )}

          {Platform.OS === 'ios' && (
            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
              <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
                <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
                  <View style={styles.sheetHeader}>
                    <Pressable onPress={() => setOpen(false)} hitSlop={8}>
                      <Text style={styles.cancel}>Cancel</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        onChange(draft);
                        setOpen(false);
                      }}
                      hitSlop={8}
                    >
                      <Text style={styles.done}>Done</Text>
                    </Pressable>
                  </View>
                  <DateTimePicker
                    value={draft}
                    mode="time"
                    is24Hour={false}
                    display="spinner"
                    onChange={(_e, d) => d && setDraft(d)}
                    style={styles.spinner}
                  />
                </Pressable>
              </Pressable>
            </Modal>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: 0.25,
    textTransform: 'uppercase',
    color: '#90A1B9',
    marginBottom: 6,
  },
  star: { color: '#90A1B9' },
  field: {
    height: 41.5,
    borderRadius: 20,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  fieldError: { borderWidth: 1, borderColor: '#EF4444' },
  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 16,
    color: '#1D293D',
    flexShrink: 1,
  },
  placeholder: { color: 'rgba(29, 41, 61, 0.5)' },
  errorText: {
    marginTop: 4,
    paddingHorizontal: 4,
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#EF4444',
  },

  overlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  cancel: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#62748E' },
  done: { fontSize: 14, fontFamily: 'Inter_700Bold', color: '#163B73' },
  spinner: { height: 200 },
});
