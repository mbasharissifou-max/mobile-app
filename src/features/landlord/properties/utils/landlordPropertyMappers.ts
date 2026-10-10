import type { ApiLandlordProperty } from '../services/landlordPropertiesApi';
import type { LandlordProperty, PropertyStatus } from '../types/property.types';

const dollars = (cents: number | null | undefined) => Math.round((cents ?? 0) / 100);

/** One status for the tabs, from the backend's approval + listing status. */
export function toUiStatus(p: ApiLandlordProperty): Exclude<PropertyStatus, 'all'> {
  if (p.approvalStatus === 'rejected' || p.listingStatus === 'rejected') return 'rejected';
  if (p.listingStatus === 'draft') return 'draft';
  if (p.approvalStatus === 'pending' || p.listingStatus === 'pending') return 'pending';
  if (p.listingStatus === 'occupied') return 'occupied';
  return 'available';
}

export function mapLandlordProperty(p: ApiLandlordProperty): LandlordProperty {
  const price = dollars(p.baseRent);
  return {
    id: p.id,
    title: p.title,
    address: p.address,
    city: p.city,
    state: p.state,
    zip: p.zip ?? '',
    price,
    priceDisplay: `$${price.toLocaleString('en-US')}/mo`,
    sqft: p.sqft ?? 0,
    beds: p.beds,
    baths: Number(p.baths) || 0,
    status: toUiStatus(p),
    isVerified: p.approvalStatus === 'approved',
    viewCount: p.views ?? 0,
    inquiryCount: p.inquiriesCount ?? 0,
    images: [...(p.images ?? [])].sort((a, b) => a.sortOrder - b.sortOrder).map((i) => i.url),
    amenities: (p.amenities ?? []).map((a) => a.amenity),
    availableFrom: p.availableFrom ?? '',
    createdAt: p.createdAt,
    rejectionReason: p.rejectionReason ?? undefined,
  };
}
