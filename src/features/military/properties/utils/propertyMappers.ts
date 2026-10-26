import type { ApiPropertyFull } from '../services/propertiesApi';
import { straightLineMilesToBase } from './geo';
import type {
  CostLineItem,
  Property,
  PropertyFeature,
  MilitaryReview,
} from '../types/property.types';

const TYPE_LABELS: Record<string, string> = {
  apartment: 'Apartment',
  house: 'House',
  condo: 'Condo',
  townhome: 'Townhome',
  studio: 'Studio',
};

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const dollars = (cents: number | null | undefined) => Math.round((cents ?? 0) / 100);

function availability(availableFrom?: string | null): string {
  if (!availableFrom) return 'Available Now';
  const d = new Date(availableFrom);
  if (Number.isNaN(d.getTime()) || d.getTime() <= Date.now()) return 'Available Now';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatReviewDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function mapProperty(api: ApiPropertyFull, isSaved: boolean): Property {
  const price = dollars(api.baseRent);
  const baths = Number(api.baths) || 0;
  const images = [...(api.images ?? [])]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((i) => i.url);
  const amenityNames = (api.amenities ?? []).map((a) => a.amenity);
  const discount = api.militaryDiscountPct != null ? Number(api.militaryDiscountPct) : 0;

  const features: PropertyFeature[] = [
    { icon: 'bed-outline', iconFamily: 'mc', label: 'Bedrooms', value: `${api.beds} BR` },
    { icon: 'shower', iconFamily: 'mc', label: 'Bathrooms', value: `${baths} BA` },
  ];
  if (api.sqft) {
    features.push({ icon: 'move-resize', iconFamily: 'mc', label: 'Square Feet', value: `${api.sqft.toLocaleString('en-US')} ft²` });
  }
  features.push({
    icon: 'paw-outline',
    iconFamily: 'ion',
    label: 'Pet Policy',
    value: api.petFriendly ? 'Pets Allowed' : 'No Pets',
  });
  if (api.laundry) features.push({ icon: 'shirt-outline', iconFamily: 'ion', label: 'Laundry', value: api.laundry });
  if (api.parking) features.push({ icon: 'car-outline', iconFamily: 'ion', label: 'Parking', value: api.parking });
  features.push({
    icon: 'sofa-outline',
    iconFamily: 'mc',
    label: 'Furnished',
    value: api.furnished ? 'Furnished' : 'Unfurnished',
  });
  if (discount > 0) {
    features.push({ icon: 'shield-outline', iconFamily: 'ion', label: 'Military Discount', value: `${discount}% Off` });
  }
    if (api.electricityProvider) {
    features.push({ icon: 'flash-outline', iconFamily: 'ion', label: 'Electricity Provider', value: api.electricityProvider.displayName });
  }
  if (api.gasProvider) {
    features.push({ icon: 'flame-outline', iconFamily: 'ion', label: 'Gas Provider', value: api.gasProvider.displayName });
  }
  if (api.waterProvider) {
    features.push({ icon: 'water-outline', iconFamily: 'ion', label: 'Water Provider', value: api.waterProvider.displayName });
  }
  if (api.internetProvider) {
    features.push({ icon: 'wifi-outline', iconFamily: 'ion', label: 'Internet Provider', value: api.internetProvider.displayName });
  }
  for (const amenity of amenityNames) {
    features.push({ icon: 'checkmark-circle-outline', iconFamily: 'ion', label: 'Amenity', value: amenity });
  }

  const lineItems: CostLineItem[] = [];
  if (api.gasEstimate > 0) {
    lineItems.push({ icon: 'flame-outline', iconFamily: 'ion', label: 'Gas (estimate)', amount: dollars(api.gasEstimate) });
  }
  if (api.hoa > 0) {
    lineItems.push({ icon: 'business-outline', iconFamily: 'ion', label: 'HOA', amount: dollars(api.hoa) });
  }
  const estimatedTotal = price + lineItems.reduce((sum, i) => sum + i.amount, 0);

  const reviews: MilitaryReview[] = (api.reviews ?? []).map((r) => ({
    id: r.id,
    name: r.reviewer?.name ?? 'Military member',
    avatarUri: r.reviewer?.avatarUrl ?? undefined,
    date: formatReviewDate(r.createdAt),
    rating: r.rating,
    text: r.body ?? '',
  }));
  const avgRating = reviews.length
    ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
    : 0;

  return {
    id: api.id,
    name: api.title,
    images,
    price,
    priceDisplay: `${money(price)}/mo`,
    location: [api.address, `${api.city}, ${api.state}`, api.zip].filter(Boolean).join(', '),
    baseDistance: straightLineMilesToBase(api),
    baseName: api.nearestInstallation?.name ?? '',
    beds: api.beds,
    baths,
    sqft: api.sqft ?? 0,
    verified: Boolean(api.landlord?.idVerified),
    petFriendly: api.petFriendly,
    furnished: api.furnished,
    availableFrom: availability(api.availableFrom),
    leaseMonths: api.leaseMonths ?? 12,
    propertyType: TYPE_LABELS[api.propertyType] ?? api.propertyType,
    isSaved,
    description: api.description ?? undefined,
    landlord: api.landlord
      ? {
          id: api.landlord.id,
          phone: api.landlord.phone ?? undefined,
          name: api.landlord.name,
          title: 'Landlord',
          avatarUri: api.landlord.avatarUrl ?? undefined,
          isVerified: api.landlord.idVerified,
          rating: avgRating,
          responseTime: '',
        }
      : undefined,
    features,
    costBreakdown: { baseRent: price, lineItems, estimatedTotal },
    nearbyResources: [],
    lat: api.lat != null && api.lat !== '' && Number.isFinite(Number(api.lat)) ? Number(api.lat) : null,
    lng: api.lng != null && api.lng !== '' && Number.isFinite(Number(api.lng)) ? Number(api.lng) : null,
    militaryReviews: reviews,
  };
}
