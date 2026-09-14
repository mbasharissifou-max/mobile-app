// src/features/auth/components/TimePickerInput.tsx
import React from 'react';
import { View, Text, Pressable, Platform, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

interface TimePickerInputProps {
  label: string;
  value: string; // display string, e.g. "6:00 AM"
  selectedTime: Date | null;
  onSelectTime: (date: Date) => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export const TimePickerInput = ({ label, value, selectedTime, onSelectTime }: TimePickerInputProps) => {
  const [showPicker, setShowPicker] = React.useState(false);

  // Android's native time picker is already a dialog — it opens and
  // closes itself. iOS's inline "spinner" style needs to be hosted in
  // our own Modal with a Done button, or it never disappears.
  const handleChange = (event: { type: string }, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
      if (event.type === 'set' && date) {
        onSelectTime(date);
      }
      return;
    }
    if (date) onSelectTime(date);
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 13, fontWeight: '500', color: '#65748B', marginBottom: 6 }}>{label}</Text>

      <Pressable
        onPress={() => setShowPicker(true)}
        style={{
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: '#F8FAFD',
          borderWidth: 1.18, borderColor: '#E8EDF5',
          borderRadius: 16, paddingHorizontal: 16,
          height: 56, gap: 12,
        }}
      >
        <Ionicons name="time-outline" size={18} color="#A7B0C2" />
        <Text
          style={{ flex: 1, fontSize: 16, fontWeight: '500', color: value ? '#1E3A5F' : 'rgba(30,58,95,0.5)' }}
          numberOfLines={1}
        >
          {value || 'Select time'}
        </Text>
        <Ionicons name="chevron-down" size={16} color="#A7B0C2" />
      </Pressable>

      {showPicker && Platform.OS === 'android' && (
        <DateTimePicker
          value={selectedTime ?? new Date()}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={handleChange}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal visible={showPicker} transparent animationType="slide">
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
            <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: 24 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', padding: 12 }}>
                <Pressable onPress={() => setShowPicker(false)} hitSlop={8}>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#275DAD' }}>Done</Text>
                </Pressable>
              </View>
              <DateTimePicker
                value={selectedTime ?? new Date()}
                mode="time"
                is24Hour={false}
                display="spinner"
                onChange={handleChange}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};
export { formatTime };