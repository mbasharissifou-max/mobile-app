import { useMemo } from 'react';
import { BUSINESS_PROFILE_DATA } from '../constants/businessProfileData';
import type { BusinessProfileData } from '../types/business-profile.types';
import { useGetMeQuery } from '../services/landlordProfileApi';
import { useListMyPropertiesQuery } from '../../properties/services/landlordPropertiesApi';

export function useBusinessProfile() {
  const { data: me } = useGetMeQuery();
  const { data: props } = useListMyPropertiesQuery();

  const business = useMemo<BusinessProfileData>(() => {
    const lp = me?.landlordProfile;
    const rating = Number(lp?.rating) || 0;
    const reviewCount = lp?.reviewCount ?? 0;
    return {
      // Cover image is a fixed design asset.
      coverImage: BUSINESS_PROFILE_DATA.coverImage,
      profileImage: me?.avatarUrl || BUSINESS_PROFILE_DATA.profileImage,
      companyName: lp?.companyName || me?.name || '',
      isVerified: Boolean(me?.idVerified),
      rating,
      reviewCount,
      stats: {
        properties: props?.total ?? 0,
        completedRentals: (props?.items ?? []).filter((p) => p.listingStatus === 'occupied').length,
        reviews: reviewCount,
        rating,
      },
      information: {
        email: me?.email ?? '',
        phone: me?.phone ?? '',
        website: lp?.website ?? '',
        address: lp?.address ?? '',
        licenseNumber: lp?.licenseNumber ?? '',
        experience: lp?.yearsExperience ?? '',
      },
      about: lp?.about ?? '',
    };
  }, [me, props]);

  return { business };
}
