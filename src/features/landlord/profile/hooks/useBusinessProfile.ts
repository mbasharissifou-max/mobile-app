import { BUSINESS_PROFILE_DATA } from '../constants/businessProfileData';

export function useBusinessProfile() {
  return {
    business: BUSINESS_PROFILE_DATA,
  };
}