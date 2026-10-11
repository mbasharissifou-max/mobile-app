import type {
  Provider,
  UtilityCategory,
} from '../types/utility.types';

export interface MilitaryDiscountInfo {
  title: string;
  description: string;
  eligibility: string;
  required: string;
  claim: string;
}

export interface ProviderContactInfo {
  website?: string;
  phone?: string;
  coverageArea?: string;
  activationTime?: string;
}

export interface CategoryDetailTemplate {
  activationTime: string;

  disconnectedStatus?: string;

  militaryDiscount?:
    MilitaryDiscountInfo;
}

/*
|--------------------------------------------------------------------------
| Four category layouts from the supplied designs
|--------------------------------------------------------------------------
*/

export const CATEGORY_DETAIL_TEMPLATES: Record<
  UtilityCategory,
  CategoryDetailTemplate
> = {
  electricity: {
    activationTime:
      '24–48 hours',
  },

  gas: {
    activationTime:
      '1–2 business days',
  },

  water: {
    activationTime:
      'Next business day',

    disconnectedStatus:
      'Pending',

    militaryDiscount: {
      title:
        'Military Discount',

      description:
        'Deposit waived for active duty with orders',

      eligibility:
        'Active duty service members and dependents',

      required:
        'Military ID or active duty orders',

      claim:
        'Upload documents during enrollment',
    },
  },

  internet: {
    activationTime:
      '2–3 days with equipment',

    militaryDiscount: {
      title:
        'Military Discount',

      description:
        '$20/mo military discount + free installation',

      eligibility:
        'Active duty service members and dependents',

      required:
        'Military ID or active duty orders',

      claim:
        'Upload documents during enrollment',
    },
  },

  trash: {
    activationTime: '1–3 business days',
  },

  hoa: {
    activationTime: 'Contact the property association',
  },
};

/*
|--------------------------------------------------------------------------
| Exact provider contact information supplied in your four Figma screens
|--------------------------------------------------------------------------
|
| If one of these providers exists in the list, we use the exact information.
|
| Other providers still open the detail screen, but website/phone are shown
| as unavailable until you add their real data.
|
*/

export const PROVIDER_CONTACT_DETAILS: Record<
  string,
  ProviderContactInfo
> = {
  'Duke Energy': {
    website:
      'duke-energy.com',

    phone:
      '+1 (800) 777-9898',

    coverageArea:
      'Fayetteville, NC & Surrounding Areas',

    activationTime:
      '24–48 hours',
  },

  'PSNC Energy': {
    website:
      'psnc.com',

    phone:
      '+1 (877) 776-2427',

    coverageArea:
      'Fayetteville Metro Area',

    activationTime:
      '1–2 business days',
  },

  'PWC Fayetteville': {
    website:
      'faypwc.com',

    phone:
      '+1 (910) 483-1382',

    coverageArea:
      'Fayetteville City & Surroundings',

    activationTime:
      'Next business day',
  },

  'AT&T Internet': {
    website:
      'att.com/internet',

    phone:
      '+1 (800) 288-2020',

    coverageArea:
      'Fort Liberty & Fayetteville',

    activationTime:
      '2–3 days with equipment',
  },
};

export function getProviderDetailData(
  provider: Provider
) {
  const categoryTemplate =
    CATEGORY_DETAIL_TEMPLATES[
      provider.category
    ];

  const contact =
    PROVIDER_CONTACT_DETAILS[
      provider.name
    ];

  return {
    company:
      provider.name,

    website:
      contact?.website,

    phone:
      contact?.phone,

    coverageArea:
      contact?.coverageArea ??
      provider.coverageArea,

    activationTime:
      contact?.activationTime ??
      categoryTemplate.activationTime,

    disconnectedStatus:
      categoryTemplate
        .disconnectedStatus,

    militaryDiscount:
      categoryTemplate
        .militaryDiscount,
  };
}