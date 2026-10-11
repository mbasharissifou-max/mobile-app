import type {
  HelpfulInformationItem,
  RecentUtilityConnection,
  UtilityCurrentProperty,
  UtilityHomeCategory,
} from '../types/utility.types';

export const CURRENT_UTILITY_PROPERTY: UtilityCurrentProperty = {
  propertyName: 'Fort Liberty — Unit 4B',

  addressLine1: '1234 Patriot Dr',
  addressLine2: 'Fayetteville, NC 28307',

  moveInDate: 'Jul 15, 2025',
  moveInRelative: '4 days ago',

  statusLabel: 'Active',
};

export const UTILITY_HOME_CATEGORIES: UtilityHomeCategory[] = [
  {
    id: 'electricity',
    name: 'Electricity',
    emoji: '⚡',
    description: 'Connected · Duke Energy',
    priceRange: '$72–$110/mo',
    status: 'connected',
    statusLabel: 'Connected',
  },
  {
    id: 'gas',
    name: 'Gas',
    emoji: '🔥',
    description: '2 providers nearby',
    priceRange: '$39–$65/mo',
  },
  {
    id: 'water',
    name: 'Water',
    emoji: '💧',
    description: 'Activation pending',
    priceRange: '$24–$45/mo',
    status: 'pending',
    statusLabel: 'Pending',
  },
  {
    id: 'internet',
    name: 'Internet',
    emoji: '🌐',
    description: '3 providers nearby',
    priceRange: '$49–$120/mo',
  },
  {
    id: 'trash',
    name: 'Trash',
    emoji: '🗑️',
    description: '2 providers nearby',
    priceRange: '$20–$45/mo',
  },
  {
    id: 'hoa',
    name: 'HOA',
    emoji: '🏢',
    description: 'Property association services',
    priceRange: 'Varies by property',
  },
];

export const HELPFUL_UTILITY_INFORMATION: HelpfulInformationItem[] = [
  {
    id: 'setup-time',
    icon: 'time',
    label: 'Avg. setup time',
    value: '24–72 hours',
  },
  {
    id: 'military-discounts',
    icon: 'military',
    label: 'Military discounts',
    value: 'Available',
    valueType: 'success',
  },
  {
    id: 'monthly-total',
    icon: 'dollar',
    label: 'Est. monthly total',
    value: '$220–$340',
  },
];

export const RECENT_UTILITY_CONNECTIONS: RecentUtilityConnection[] = [
  {
    id: 'duke-energy',

    initials: 'DE',

    name: 'Duke Energy',

    subtitle:
      'Electricity · Jul 10, 2025',

    category: 'electricity',

    status: 'connected',

    statusLabel: 'Connected',
  },

  {
    id: 'pwc-fayetteville',

    initials: 'PW',

    name: 'PWC Fayetteville',

    subtitle:
      'Water · Jul 14, 2025',

    category: 'water',

    status: 'pending',

    statusLabel: 'Pending',
  },
];