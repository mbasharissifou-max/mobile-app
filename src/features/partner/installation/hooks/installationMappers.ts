import type { InstallationData } from '../types/installation.types';
import type { ApiMyInstallation } from '../services/partnerInstallationApi';

const BRANCHES: { enum: string; label: string }[] = [
  { enum: 'army', label: 'Army' },
  { enum: 'navy', label: 'Navy' },
  { enum: 'air_force', label: 'Air Force' },
  { enum: 'marine_corps', label: 'Marine Corps' },
  { enum: 'coast_guard', label: 'Coast Guard' },
  { enum: 'space_force', label: 'Space Force' },
];

/** The app's office ids → the backend's office keys. */
const OFFICE_KEYS: Record<string, string> = {
  housing: 'housing',
  transportation: 'transportation',
  'family-support': 'family_support',
};

export const officeKeyToBackend = (id: string) => OFFICE_KEYS[id] ?? id;

export function branchFromBaseType(baseType: string): string | undefined {
  const lower = baseType.toLowerCase();
  return BRANCHES.find((b) => lower.startsWith(b.label.toLowerCase()))?.enum;
}

export function mapInstallation(api: ApiMyInstallation): InstallationData {
  const label = BRANCHES.find((b) => b.enum === api.branch)?.label ?? 'Army';
  const offices: InstallationData['offices'] = {};
  for (const [id, key] of Object.entries(OFFICE_KEYS)) {
    const office = api.offices?.find((o) => o.officeKey === key);
    offices[id] = { phone: office?.phone ?? '', building: office?.building ?? '' };
  }
  return {
    name: api.name,
    address: api.address ?? '',
    gps: api.gpsCoordinates ?? '',
    gateDelay: api.gateDelayMinutes == null ? '' : String(api.gateDelayMinutes),
    baseType: api.baseType || `${label} · Active Duty Installation`,
    hoursFrom: api.hoursFrom ?? '',
    hoursTo: api.hoursTo ?? '',
    emergencyNumber: api.emergencyNumber ?? '',
    website: api.website ?? '',
    notes: api.notes ?? '',
    offices,
  };
}
