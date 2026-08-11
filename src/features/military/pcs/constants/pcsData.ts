// src/features/military/pcs/constants/pcsData.ts
import { PCSDashboardData, TaskCategory } from '../types/pcs.types';

export const TASK_CATEGORIES: TaskCategory[] = [
  'Housing',
  'Utilities',
  'Education',
  'Documents',
  'Storage',
  'Moving',
  'Childcare',
  'Admin',
  'Healthcare',
  'Finance',
];

export const REMINDER_OPTIONS = [
  'None',
  '1 Hour Before',
  '3 Hours Before',
  '1 Day Before',
  '2 Days Before',
  '1 Week Before',
];

export const MOCK_PCS_DATA: PCSDashboardData = {
  currentMove: {
    from: 'Fort Bragg, NC',
    to: 'Fort Liberty, NC',
    moveDate: '2025-07-15',
    totalTasks: 10,
    completedTasks: 5,
  },
  tasks: [
    {
      id: '1',
      name: 'Setup Electricity — Duke Energy',
      description: 'Call Duke Energy to set up electricity at the new address.',
      category: 'Utilities',
      priority: 'High',
      status: 'Pending',
      dueDate: '2025-07-25',
      reminder: '1 Day Before',
      notes: 'Account number is in the moving folder.',
      createdAt: '2025-07-01',
    },
    {
      id: '2',
      name: 'Enroll Children in School',
      description: 'Enroll kids at the new district before the deadline.',
      category: 'Education',
      priority: 'High',
      status: 'Pending',
      dueDate: '2025-08-01',
      reminder: '2 Days Before',
      notes: '',
      createdAt: '2025-07-02',
    },
    {
      id: '3',
      name: 'Update Address with DEERS',
      description: 'Update personal address with DEERS system.',
      category: 'Admin',
      priority: 'High',
      status: 'Pending',
      dueDate: '2025-07-28',
      reminder: '1 Day Before',
      notes: '',
      createdAt: '2025-07-03',
    },
    {
      id: '4',
      name: 'Setup Internet Service',
      description: 'Schedule internet installation at new residence.',
      category: 'Utilities',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2025-07-26',
      reminder: '1 Day Before',
      notes: '',
      createdAt: '2025-07-04',
    },
    {
      id: '5',
      name: 'Enroll at Fort Liberty CDC',
      description:
        'Add enrollment documents for Fort Liberty CDC and complete the registration before the deadline. Ensure all forms are notarized and submitted.',
      category: 'Childcare',
      priority: 'High',
      status: 'Pending',
      dueDate: '2025-08-15',
      reminder: '1 Day Before',
      notes: "Bring military ID, child's birth certificate, and vaccination records.",
      createdAt: '2025-07-23',
    },
  ],
};
