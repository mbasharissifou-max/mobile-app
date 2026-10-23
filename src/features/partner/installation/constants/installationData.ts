// src/features/partner/installation/constants/installationData.ts
import type {
  HelpfulLink,
  InstallationData,
  KeyOffice,
} from '../types/installation.types';

/** Blank form state shown until the partner's real installation has loaded. */
export const INITIAL_INSTALLATION: InstallationData = {
  name: '',
  address: '',
  gps: '',
  baseType: '',
  hoursFrom: '',
  hoursTo: '',
  emergencyNumber: '',
  website: '',
  notes: '',
  offices: {
    housing: { phone: '', building: '' },
    transportation: { phone: '', building: '' },
    'family-support': { phone: '', building: '' },
  },
};

export const KEY_OFFICES: KeyOffice[] = [
  { id: 'housing', name: 'Housing Office', icon: 'home-outline' },
  { id: 'transportation', name: 'Transportation Office', icon: 'bus-outline' },
  { id: 'family-support', name: 'Family Support Center', icon: 'people-outline' },
];

export const HELPFUL_LINKS: HelpfulLink[] = [
  { id: 'pcs', label: 'PCS Guide', icon: 'book-outline' },
  { id: 'visitor', label: 'Visitor Information', icon: 'map-outline' },
  { id: 'parking', label: 'Parking Rules', icon: 'car-outline' },
  { id: 'security', label: 'Security Instructions', icon: 'shield-checkmark-outline' },
  { id: 'documents', label: 'Required Documents', icon: 'document-text-outline' },
];

export const BASE_TYPE_OPTIONS = [
  'Army · Active Duty Installation',
  'Navy · Naval Base',
  'Air Force · Active Duty Installation',
  'Marine Corps · Active Duty Installation',
  'Coast Guard · Active Duty Installation',
  'Space Force · Active Duty Installation',
];
