// src/features/partner/installation/types/installation.types.ts
import { Ionicons } from '@expo/vector-icons';

export type IconName = keyof typeof Ionicons.glyphMap;

/** One of the read-only rows in the summary card */
export interface InstallationRow {
  id: string;
  label: string;
  value: string;
}

/** Key Offices section (Housing / Transportation / Family Support) */
export interface KeyOffice {
  id: string;
  name: string;
  icon: IconName;
}

export interface OfficeValue {
  phone: string;
  building: string;
}

/** Helpful Information links card */
export interface HelpfulLink {
  id: string;
  label: string;
  icon: IconName;
}

/** Full editable installation form data */
export interface InstallationData {
  name: string;
  address: string;
  gps: string;
  /** Typical morning wait at the gate, in minutes (as typed). */
  gateDelay: string;
  baseType: string;
  hoursFrom: string;
  hoursTo: string;
  emergencyNumber: string;
  website: string;
  notes: string;
  offices: Record<string, OfficeValue>;
}

/** 'view' = summary frame (Edit btn), 'edit' = form frame (Done btn) */
export type InstallationMode = 'view' | 'edit';
