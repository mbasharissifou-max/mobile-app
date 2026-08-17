import type {
  VerificationStep,
  VerificationDocument,
} from '../types/verification.types';

export const VERIFICATION_STEPS: VerificationStep[] = [
  {
    id: 'vs-1',
    label: 'Documents Submitted',
    status: 'completed',
    date: 'Jan 15, 2024',
  },
  {
    id: 'vs-2',
    label: 'Under Review',
    status: 'completed',
    date: 'Jan 16, 2024',
  },
  {
    id: 'vs-3',
    label: 'Identity Verified',
    status: 'completed',
    date: 'Jan 18, 2024',
  },
  {
    id: 'vs-4',
    label: 'Business Review',
    status: 'in_progress',
  },
  {
    id: 'vs-5',
    label: 'Fully Verified',
    status: 'locked',
  },
];

export const VERIFICATION_DOCUMENTS: VerificationDocument[] = [
  {
    id: 'vd-1',
    label: 'Ownership Documents',
    isUploaded: false,
  },
  {
    id: 'vd-2',
    label: 'Utility Bill',
    isUploaded: false,
  },
  {
    id: 'vd-3',
    label: 'Address Proof',
    isUploaded: false,
  },
];

export const OVERALL_PROGRESS = 60;