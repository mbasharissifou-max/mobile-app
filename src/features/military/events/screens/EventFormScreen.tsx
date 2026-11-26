import React, { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useToast } from '../../../../shared/hooks/useToast';
import { extractErrorMessage } from '../../../../shared/utils/apiError';
import { ConfirmModal } from '../../../../shared/components/ui/ConfirmModal';
import {
  useCreateEventMutation,
  useListMyEventsQuery,
  useUpdateEventMutation,
  type EventInput,
} from '../services/militaryEventsApi';

type PickerMode = 'date' | 'start' | 'end';

const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const fmtTime = (d: Date) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const LABEL = { fontSize: 13, fontFamily: 'Inter_500Medium', color: '#65748B', marginBottom: 6 } as const;
const FIELD = {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#E8EDF5',
  borderRadius: 14,
  paddingHorizontal: 14,
  minHeight: 50,
  fontSize: 15,
  fontFamily: 'Inter_400Regular',
  color: '#1E3A5F',
} as const;

function PickerField({
  icon,
  value,
  placeholder,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  placeholder: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[FIELD, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
      <Ionicons name={icon} size={18} color="#A7B0C2" />
      <Text style={{ flex: 1, fontSize: 15, color: value ? '#1E3A5F' : '#A7B0C2' }}>{value || placeholder}</Text>
    </Pressable>
  );
}

/** Create (no `id` param) or edit (`id` of one of my pending/rejected events). */
export default function EventFormScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editing = !!id;

  const mine = useListMyEventsQuery(undefined, { skip: !editing });
  const [createEvent, { isLoading: creating }] = useCreateEventMutation();
  const [updateEvent, { isLoading: updating }] = useUpdateEventMutation();
  const busy = creating || updating;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'event' | 'announcement'>('event');
  const [date, setDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const [picker, setPicker] = useState<PickerMode | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    if (!editing || prefilled || !mine.data) return;
    const ev = mine.data.find((e) => e.id === id);
    if (!ev) return;
    setTitle(ev.title);
    setDescription(ev.description ?? '');
    setType(ev.type === 'announcement' ? 'announcement' : 'event');
    const start = new Date(ev.startsAt);
    setDate(start);
    setStartTime(start);
    setEndTime(ev.endsAt ? new Date(ev.endsAt) : null);
    setLocation(ev.location ?? '');
    setCapacity(ev.maxParticipants ? String(ev.maxParticipants) : '');
    setPrefilled(true);
  }, [editing, prefilled, mine.data, id]);

  const combine = (day: Date, time: Date) => {
    const d = new Date(day);
    d.setHours(time.getHours(), time.getMinutes(), 0, 0);
    return d;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (title.trim().length < 3) e.title = 'Enter a title (at least 3 characters).';
    if (!date) e.date = 'Pick a date.';
    if (!startTime) e.start = 'Pick a start time.';
    if (date && startTime) {
      const s = combine(date, startTime);
      if (!editing && s.getTime() < Date.now()) e.start = 'Start must be in the future.';
      if (endTime && combine(date, endTime).getTime() <= s.getTime()) e.end = 'End must be after the start.';
    }
    if (!location.trim()) e.location = 'Enter a location.';
    if (capacity.trim() && (!/^\d+$/.test(capacity.trim()) || Number(capacity) < 1)) {
      e.capacity = 'Capacity must be a whole number.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate() || !date || !startTime) return;
    const body: EventInput = {
      title: title.trim(),
      description: description.trim() || undefined,
      type,
      startsAt: combine(date, startTime).toISOString(),
      endsAt: endTime ? combine(date, endTime).toISOString() : undefined,
      location: location.trim(),
      maxParticipants: capacity.trim() ? Number(capacity) : undefined,
    };
    try {
      if (editing && id) await updateEvent({ id, body }).unwrap();
      else await createEvent(body).unwrap();
      setSubmitted(true);
    } catch (err) {
      toast.error('Could not submit event', extractErrorMessage(err, 'Please try again.'));
    }
  };

  const onPick = (mode: PickerMode) => (event: { type: string }, value?: Date) => {
    if (Platform.OS === 'android') {
      setPicker(null);
      if (event.type !== 'set' || !value) return;
    }
    if (!value) return;
    if (mode === 'date') setDate(value);
    else if (mode === 'start') setStartTime(value);
    else setEndTime(value);
  };

  const pickerValue = picker === 'date' ? (date ?? new Date()) : picker === 'start' ? (startTime ?? new Date()) : (endTime ?? startTime ?? new Date());

  const err = (k: string) => (errors[k] ? <Text style={{ color: '#DC2626', fontSize: 12, marginTop: 4 }}>{errors[k]}</Text> : null);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: insets.top + 12, paddingBottom: 12 }}>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="chevron-back" size={18} color="#163B73" />
        </Pressable>
        <Text style={{ fontSize: 16, fontFamily: 'Inter_700Bold', color: '#163B73' }}>
          {editing ? 'Edit event' : 'Create event'}
        </Text>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 40, gap: 16 }}
      >
        <View style={{ padding: 12, borderRadius: 12, backgroundColor: 'rgba(22, 59, 115, 0.07)', flexDirection: 'row', gap: 8 }}>
          <Ionicons name="shield-checkmark-outline" size={18} color="#163B73" />
          <Text style={{ flex: 1, fontSize: 12, color: '#163B73', lineHeight: 17 }}>
            Events are reviewed by an admin before they appear for other families.
          </Text>
        </View>

        <View>
          <Text style={LABEL}>Type</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(['event', 'announcement'] as const).map((t) => (
              <Pressable
                key={t}
                onPress={() => setType(t)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  paddingVertical: 12,
                  borderRadius: 12,
                  backgroundColor: type === t ? '#163B73' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: type === t ? '#163B73' : '#E8EDF5',
                }}
              >
                <Text style={{ fontSize: 14, fontFamily: 'Inter_600SemiBold', color: type === t ? '#FFFFFF' : '#163B73' }}>
                  {t === 'event' ? 'Event' : 'Gathering'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View>
          <Text style={LABEL}>Title</Text>
          <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Welcome picnic" placeholderTextColor="#A7B0C2" style={FIELD} maxLength={120} />
          {err('title')}
        </View>

        <View>
          <Text style={LABEL}>Description (optional)</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="What should families know?"
            placeholderTextColor="#A7B0C2"
            multiline
            textAlignVertical="top"
            style={[FIELD, { minHeight: 100, paddingTop: 12 }]}
          />
        </View>

        <View>
          <Text style={LABEL}>Date</Text>
          <PickerField icon="calendar-outline" value={date ? fmtDate(date) : ''} placeholder="Select date" onPress={() => setPicker('date')} />
          {err('date')}
        </View>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={LABEL}>Start time</Text>
            <PickerField icon="time-outline" value={startTime ? fmtTime(startTime) : ''} placeholder="Start" onPress={() => setPicker('start')} />
            {err('start')}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={LABEL}>End time (optional)</Text>
            <PickerField icon="time-outline" value={endTime ? fmtTime(endTime) : ''} placeholder="End" onPress={() => setPicker('end')} />
            {err('end')}
          </View>
        </View>

        <View>
          <Text style={LABEL}>Location</Text>
          <TextInput value={location} onChangeText={setLocation} placeholder="Base, city or venue" placeholderTextColor="#A7B0C2" style={FIELD} />
          {err('location')}
        </View>

        <View>
          <Text style={LABEL}>Capacity (optional)</Text>
          <TextInput value={capacity} onChangeText={setCapacity} placeholder="Max attendees" placeholderTextColor="#A7B0C2" keyboardType="number-pad" style={FIELD} />
          {err('capacity')}
        </View>

        <Pressable
          onPress={submit}
          disabled={busy}
          style={{ backgroundColor: '#163B73', borderRadius: 14, paddingVertical: 15, alignItems: 'center', opacity: busy ? 0.7 : 1, marginTop: 4 }}
        >
          {busy ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={{ color: '#FFFFFF', fontSize: 15, fontFamily: 'Inter_600SemiBold' }}>
              {editing ? 'Save & resubmit' : 'Submit for approval'}
            </Text>
          )}
        </Pressable>
      </ScrollView>

      {picker && Platform.OS === 'android' && (
        <DateTimePicker
          value={pickerValue}
          mode={picker === 'date' ? 'date' : 'time'}
          minimumDate={picker === 'date' ? new Date() : undefined}
          display="default"
          onChange={onPick(picker)}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal visible={!!picker} transparent animationType="slide" onRequestClose={() => setPicker(null)}>
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
            <View style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: 24 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', padding: 12 }}>
                <Pressable onPress={() => setPicker(null)} hitSlop={8}>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#275DAD' }}>Done</Text>
                </Pressable>
              </View>
              {picker ? (
                <DateTimePicker
                  value={pickerValue}
                  mode={picker === 'date' ? 'date' : 'time'}
                  minimumDate={picker === 'date' ? new Date() : undefined}
                  display="spinner"
                  onChange={onPick(picker)}
                />
              ) : null}
            </View>
          </View>
        </Modal>
      )}

      <ConfirmModal
        visible={submitted}
        variant="default"
        icon="checkmark-circle-outline"
        title="Submitted for admin approval"
        message="We will publish your event as soon as an admin approves it. You can track its status in My events."
        confirmLabel="Go to My events"
        cancelLabel="Close"
        onConfirm={() => {
          setSubmitted(false);
          router.replace({ pathname: '/(military)/events', params: { tab: 'mine' } } as never);
        }}
        onCancel={() => {
          setSubmitted(false);
          router.back();
        }}
      />
    </ScreenWrapper>
  );
}
