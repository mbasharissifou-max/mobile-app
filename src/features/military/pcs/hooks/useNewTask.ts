// src/features/military/pcs/hooks/useNewTask.ts
import { useState } from 'react';
import { NewTaskFormValues, PCSTask, TaskCategory, TaskPriority } from '../types/pcs.types';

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

  /** Fills the form from an existing task (edit mode). */
  const load = (task: PCSTask) =>
    setForm({
      name: task.name,
      description: task.description ?? '',
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      reminder: task.reminder ?? '',
      notes: task.notes ?? '',
    });

  const isValid = form.name.trim().length > 0 && form.category !== null && form.priority !== null;

  return { form, setField, toggleCategory, selectPriority, reset, load, isValid };
}
