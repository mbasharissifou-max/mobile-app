// src/features/partner/installation/constants/installationData.ts
import type {
  HelpfulLink,
  InstallationData,
  KeyOffice,
} from '../types/installation.types';

export const INITIAL_INSTALLATION: InstallationData = {
  name: 'Fort Liberty (formerly Fort Bragg)',
  address: '2175 Reilly Rd, Fort Liberty, NC 28310',
  gps: '35.1335° N, 79.0060° W',
  baseType: 'Army · Active Duty Installation',
  hoursFrom: '06:00',
  hoursTo: '22:00',
  emergencyNumber: '(910) 907-9911',
  website: 'www.fortliberty.mil',
  notes: '',
  gateDelay: '',
  offices: {
    housing: { phone: '(910) 396-0781', building: 'Bldg 2-1775' },
    transportation: { phone: '(910) 432-6900', building: 'Bldg 3-1735' },
    'family-support': { phone: '(910) 396-1501', building: 'Bldg 4-2843' },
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
