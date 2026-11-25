// src/features/military/pcs/screens/NewTaskScreen.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { DatePickerInput } from '@/features/auth/components/DatePickerInput';
import { useNewTask } from '../hooks/useNewTask';
import { usePCSDashboard } from '../hooks/usePCSDashboard';
import { useToast } from '@/shared/hooks/useToast';
import { apiErrorMessage } from '@/store/apiError';
import CategoryChipGrid from '../components/CategoryChipGrid';
import PrioritySelector from '../components/PrioritySelector';
import { REMINDER_OPTIONS } from '../constants/pcsData';
import { TaskStatus } from '../types/pcs.types';

/** 'YYYY-MM-DD', matching what the rest of the app (backend dueDate,
 * TaskCard/TaskDetailsScreen's `new Date(iso)` parsing) expects. */
function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Display label for the picker button, e.g. "Jul 25, 2025". */
function formatDateLabel(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function NewTaskScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // /pcs/new-task            -> add a task
  // /pcs/new-task?id=<taskId> -> edit that task
  const { id: editId } = useLocalSearchParams<{ id?: string }>();
  const { addTask, updateTask, allTasks } = usePCSDashboard();
  const { form, setField, toggleCategory, selectPriority, reset, load, isValid } = useNewTask();
  const editing = editId ? allTasks.find((t) => t.id === editId) : undefined;
  const isEdit = !!editId;
  const loaded = useRef(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (editing && !loaded.current) {
      loaded.current = true;
      load(editing);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing]);
  const toast = useToast();
  const [reminderOpen, setReminderOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // form.dueDate only stores the ISO string; DatePickerInput/CustomCalendar
  // work in terms of a Date object plus a separate display label, same
  // pattern as useLocationInfo's movingDate/rawMovingDate.
  const selectedDate = form.dueDate ? new Date(`${form.dueDate}T00:00:00`) : null;
  const dueDateLabel = selectedDate ? formatDateLabel(selectedDate) : '';

  const handleSelectDate = (date: Date) => {
    setField('dueDate', toIsoDate(date));
  };

  const handleSave = async () => {
    if (saving || !isValid || !form.category || !form.priority) return;
    setSaving(true);
    try {
      const fields = {
        name: form.name.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
        dueDate: form.dueDate || new Date().toISOString().split('T')[0],
        reminder: form.reminder,
        notes: form.notes.trim(),
      };
      if (isEdit && editId) {
        await updateTask(editId, fields);
        toast.success('Task updated', 'Your changes have been saved.');
      } else {
        await addTask({ ...fields, status: 'Pending' as TaskStatus });
        toast.success('Task Added!', 'Your new task has been saved.');
      }
      reset();
      router.back();
    } catch (e) {
      toast.error(isEdit ? 'Could not update task' : 'Could not add task', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} keyboardAware>
      {/* Fixed header — sits below status bar using insets */}


      {/* Scrollable form */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
              <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={17} color="#163B73" />
        </TouchableOpacity>
        <Text style={styles.heading}>{isEdit ? 'Edit Task' : 'New Task'}</Text>
        <View style={{ width: 36 }} />
      </View>
        <View style={styles.card}>
          {/* Task Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>TASK NAME *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Enroll at Fort Liberty CDC"
              placeholderTextColor="#99A1AF"
              value={form.name}
              onChangeText={(v) => setField('name', v)}
            />
          </View>

          {/* Description */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>DESCRIPTION</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add more details about this task..."
              placeholderTextColor="#99A1AF"
              value={form.description}
              onChangeText={(v) => setField('description', v)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Category */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CATEGORY</Text>
            <CategoryChipGrid selected={form.category} onToggle={toggleCategory} />
          </View>

          {/* Priority */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>PRIORITY</Text>
            <PrioritySelector selected={form.priority} onSelect={selectPriority} />
          </View>

          {/* Due Date — same CustomCalendar bottom-sheet used in the
              military profile's Location Info step, via DatePickerInput. */}
          <View style={styles.fieldGroup}>
            <DatePickerInput
              label="DUE DATE"
              value={dueDateLabel}
              showPicker={showDatePicker}
              onOpenPicker={() => setShowDatePicker(true)}
              onClosePicker={() => setShowDatePicker(false)}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
            />
          </View>

          {/* Reminder */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>REMINDER</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setReminderOpen(true)}
              activeOpacity={0.7}
            >
              <Text style={form.reminder ? styles.dropdownValue : styles.dropdownPlaceholder}>
                {form.reminder || 'Select reminder...'}
              </Text>
              <Ionicons name="chevron-down" size={14} color="#99A1AF" />
            </TouchableOpacity>
          </View>

          {/* Notes */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>NOTES</Text>
            <TextInput
              style={[styles.input, styles.textAreaSmall]}
              placeholder="Additional notes or reminders..."
              placeholderTextColor="#99A1AF"
              value={form.notes}
              onChangeText={(v) => setField('notes', v)}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>
              {/* Fixed footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => { reset(); router.back(); }}
          activeOpacity={0.7}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.saveBtn, (!isValid || saving) && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!isValid || saving}
          activeOpacity={0.8}
        >
          <Text style={styles.saveText}>{saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Save Task'}</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>



      {/* Reminder picker modal */}
      <Modal visible={reminderOpen} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setReminderOpen(false)}
          activeOpacity={1}
        >
          <View style={styles.modalCard}>
            <FlatList
              data={REMINDER_OPTIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.reminderOption,
                    form.reminder === item && styles.reminderOptionSelected,
                  ]}
                  onPress={() => { setField('reminder', item); setReminderOpen(false); }}
                >
                  <Text
                    style={[
                      styles.reminderOptionText,
                      form.reminder === item && styles.reminderOptionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  heading: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: '#163B73',
    letterSpacing: -0.4,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
    padding: 16,
    gap: 16,
  },
  fieldGroup: { gap: 6 },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#163B73',
    letterSpacing: 0.275,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: 'rgba(22,59,115,0.05)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#1A1A2E',
  },
  textArea: {
    minHeight: 80,
    paddingTop: 10,
  },
  textAreaSmall: {
    minHeight: 60,
    paddingTop: 10,
  },
  dropdown: {
    backgroundColor: 'rgba(22,59,115,0.05)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownPlaceholder: { fontSize: 13, color: '#99A1AF' },
  dropdownValue: { fontSize: 13, color: '#1A1A2E', fontWeight: '500' },
  footer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 50,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#163B73',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#163B73',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  reminderOption: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  reminderOptionSelected: {
    backgroundColor: 'rgba(22,59,115,0.07)',
  },
  reminderOptionText: {
    fontSize: 14,
    color: '#1A1A2E',
  },
  reminderOptionTextSelected: {
    fontWeight: '700',
    color: colors.primary,
  },
});