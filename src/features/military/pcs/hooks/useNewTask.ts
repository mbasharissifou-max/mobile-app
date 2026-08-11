// src/features/military/pcs/hooks/useNewTask.ts
import { useState } from 'react';
import { NewTaskFormValues, TaskCategory, TaskPriority } from '../types/pcs.types';

const INITIAL: NewTaskFormValues = {
  name: '',
  description: '',
  category: null,
  priority: null,
  dueDate: '',
  reminder: '',
  notes: '',
};

export function useNewTask() {
  const [form, setForm] = useState<NewTaskFormValues>(INITIAL);

  const setField = <K extends keyof NewTaskFormValues>(key: K, value: NewTaskFormValues[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleCategory = (cat: TaskCategory) =>
    setForm((prev) => ({ ...prev, category: prev.category === cat ? null : cat }));

  const selectPriority = (p: TaskPriority) =>
    setForm((prev) => ({ ...prev, priority: prev.priority === p ? null : p }));

  const reset = () => setForm(INITIAL);

  const isValid = form.name.trim().length > 0 && form.category !== null && form.priority !== null;

  return { form, setField, toggleCategory, selectPriority, reset, isValid };
}
