// Opens the system share sheet for a listing (text + deep link).
import { Share } from 'react-native';
import * as Linking from 'expo-linking';
import type { LandlordProperty } from '../types/property.types';

export async function shareProperty(p: LandlordProperty): Promise<void> {
  const link = Linking.createURL(`/properties/property-detail/${p.id}`);
  const baths = p.baths % 1 === 0 ? String(p.baths) : p.baths.toFixed(1);
  const message = [
    `${p.title} - ${p.priceDisplay}`,
    `${p.beds} bd / ${baths} ba in ${p.city}, ${p.state}`,
    'See it on HouseOps:',
    link,
  ].join('\n');
  await Share.share({ message, title: p.title });
}
