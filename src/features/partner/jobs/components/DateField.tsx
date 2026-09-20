// src/features/partner/jobs/components/DateField.tsx
//
// A tappable field that opens a real date picker.
// Same approach as src/features/auth/components/TimePickerInput.tsx:
//   - Android: the native picker is already a dialog, so it opens/closes itself.
//   - iOS: the spinner is hosted in our own Modal with Cancel / Done buttons.
//
// `value` is a "YYYY-MM-DD" string ('' = nothing selected).

import React, { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

interface DateFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Earliest selectable date. Defaults to today. */
  minimumDate?: Date;
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// Build the string from LOCAL date parts. toISOString() would shift the day
// for users east/west of UTC (e.g. picking the 15th could save the 14th).
function toDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function fromDateString(v: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
}

function display(v: string): string {
  const d = fromDateString(v);
  if (!d) return '';
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export default function DateField({
  value,
  onChange,
  placeholder = 'Select date',
  minimumDate,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  // iOS: hold the spinner's value until the user taps Done.
  const [draft, setDraft] = useState<Date>(new Date());

  const selected = fromDateString(value);
  const min = minimumDate ?? new Date();

  const openPicker = () => {
    setDraft(selected ?? new Date());
    setOpen(true);
  };

  const handleAndroid = (event: { type: string }, date?: Date) => {
    setOpen(false);
    if (event.type === 'set' && date) onChange(toDateString(date));
  };

  return (
    <View>
      <Pressable style={styles.field} onPress={openPicker} accessibilityRole="button">
        <Text style={[styles.text, !value && styles.placeholder]} numberOfLines={1}>
          {display(value) || placeholder}
        </Text>
        <View style={styles.right}>
          {value ? (
            <Pressable
              hitSlop={8}
              onPress={() => onChange('')}
              accessibilityLabel="Clear date"
            >
              <Ionicons name="close-circle" size={16} color="#90A1B9" />
            </Pressable>
          ) : null}
          <Ionicons name="calendar-outline" size={14} color="#90A1B9" />
        </View>
      </Pressable>

      {open && Platform.OS === 'android' && (
        <DateTimePicker
          value={selected ?? new Date()}
          mode="date"
          display="default"
          minimumDate={min}
          onChange={handleAndroid}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal
          visible={open}
          transparent
          animationType="fade"
          onRequestClose={() => setOpen(false)}
        >
          <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
            <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
              <View style={styles.sheetHeader}>
                <Pressable onPress={() => setOpen(false)} hitSlop={8}>
                  <Text style={styles.cancel}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    onChange(toDateString(draft));
                    setOpen(false);
                  }}
                  hitSlop={8}
                >
                  <Text style={styles.done}>Done</Text>
                </Pressable>
              </View>
              <DateTimePicker
                value={draft}
                mode="date"
                display="spinner"
                minimumDate={min}
                onChange={(_e, d) => d && setDraft(d)}
                style={styles.spinner}
              />
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Matches the create-job form's `dropdown` look exactly.
  field: {
    width: '100%',
    height: 41.5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 13,
    lineHeight: 16,
    fontFamily: 'Inter_400Regular',
    color: '#1D293D',
    flexShrink: 1,
  },
  placeholder: { color: 'rgba(29, 41, 61, 0.5)' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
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
