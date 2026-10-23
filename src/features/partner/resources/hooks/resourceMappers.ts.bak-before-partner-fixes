import type { PartnerResource } from '../types/resource.types';
import type { ApiPartnerResource } from '../services/partnerResourcesApi';

/** The partner app's category names ↔ the backend's. */
const TO_BACKEND: Record<string, string> = {
  Schools: 'schools',
  Hospitals: 'hospitals',
  Hotels: 'hotels',
  Daycare: 'childcare',
  Storage: 'storage',
  Emergency: 'emergency',
  Legal: 'legal',
  Financial: 'financial',
};
const TO_LABEL: Record<string, string> = Object.fromEntries(
  Object.entries(TO_BACKEND).map(([label, value]) => [value, label]),
);

export const categoryToBackend = (label: string) => TO_BACKEND[label] ?? undefined;

export interface ParsedHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

/** Hours are stored as "Mon–Fri: 8:00 AM – 5:00 PM; Sat: 9:00 AM – 1:00 PM; Sun: Closed". */
export function buildHours(weekdayOpen: string, weekdayClose: string, satOpen: string, satClose: string): string {
  const range = (a: string, b: string) => (a.trim() && b.trim() ? `${a.trim()} – ${b.trim()}` : 'Closed');
  return `Mon–Fri: ${range(weekdayOpen, weekdayClose)}; Sat: ${range(satOpen, satClose)}; Sun: Closed`;
}

export function parseHours(hours?: string | null): ParsedHours | undefined {
  if (!hours) return undefined;
  const pick = (label: string) => hours.match(new RegExp(`${label}:\\s*([^;]+)`))?.[1]?.trim();
  const weekdays = pick('Mon–Fri');
  const saturday = pick('Sat');
  if (!weekdays && !saturday) return undefined;
  return { weekdays: weekdays ?? 'Closed', saturday: saturday ?? 'Closed', sunday: pick('Sun') ?? 'Closed' };
}

export function splitRange(value?: string): [string, string] {
  if (!value || /closed/i.test(value)) return ['', ''];
  const [open, close] = value.split(/\s*[–-]\s*/);
  return [open ?? '', close ?? ''];
}

export function mapPartnerResource(r: ApiPartnerResource): PartnerResource & { hours?: ParsedHours } {
  return {
    id: r.id,
    title: r.name,
    category: (r.category && TO_LABEL[r.category]) || 'Emergency',
    description: r.description ?? '',
    contactEmail: '',
    phone: r.phone ?? '',
    address: r.address ?? '',
    website: r.website ?? '',
    url: r.website ?? '',
    isPublished: r.isPublished,
    isVerified: false,
    viewCount: 0,
    createdAt: r.createdAt,
    hours: parseHours(r.hours),
  };
}
