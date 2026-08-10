export type VerificationStepStatus = 'completed' | 'in_progress' | 'pending' | 'locked';

export interface VerificationStep {
  id: string;
  label: string;
  status: VerificationStepStatus;
  date?: string;
}

export interface VerificationDocument {
  id: string;
  label: string;
  isUploaded: boolean;
}