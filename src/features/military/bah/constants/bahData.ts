import type {
  MilitaryRank,
} from '../types/bah.types';

/**
 * ============================================================
 * MILITARY RANKS
 * ============================================================
 */

export const MILITARY_RANKS:
  MilitaryRank[] = [
  // Enlisted
  {
    id: 'E-1',
    label: 'E-1',
    category: 'enlisted',
  },
  {
    id: 'E-2',
    label: 'E-2',
    category: 'enlisted',
  },
  {
    id: 'E-3',
    label: 'E-3',
    category: 'enlisted',
  },
  {
    id: 'E-4',
    label: 'E-4',
    category: 'enlisted',
  },
  {
    id: 'E-5',
    label: 'E-5',
    category: 'enlisted',
  },
  {
    id: 'E-6',
    label: 'E-6',
    category: 'enlisted',
  },
  {
    id: 'E-7',
    label: 'E-7',
    category: 'enlisted',
  },
  {
    id: 'E-8',
    label: 'E-8',
    category: 'enlisted',
  },
  {
    id: 'E-9',
    label: 'E-9',
    category: 'enlisted',
  },

  // Warrant Officers
  {
    id: 'W-1',
    label: 'W-1',
    category: 'warrant',
  },
  {
    id: 'W-2',
    label: 'W-2',
    category: 'warrant',
  },
  {
    id: 'W-3',
    label: 'W-3',
    category: 'warrant',
  },
  {
    id: 'W-4',
    label: 'W-4',
    category: 'warrant',
  },
  {
    id: 'W-5',
    label: 'W-5',
    category: 'warrant',
  },

  // Officers
  {
    id: 'O-1',
    label: 'O-1',
    category: 'officer',
  },
  {
    id: 'O-2',
    label: 'O-2',
    category: 'officer',
  },
  {
    id: 'O-3',
    label: 'O-3',
    category: 'officer',
  },
  {
    id: 'O-4',
    label: 'O-4',
    category: 'officer',
  },
  {
    id: 'O-5',
    label: 'O-5',
    category: 'officer',
  },
  {
    id: 'O-6',
    label: 'O-6',
    category: 'officer',
  },
  {
    id: 'O-7',
    label: 'O-7',
    category: 'officer',
  },
  {
    id: 'O-8',
    label: 'O-8',
    category: 'officer',
  },
  {
    id: 'O-9',
    label: 'O-9',
    category: 'officer',
  },
  {
    id: 'O-10',
    label: 'O-10',
    category: 'officer',
  },
];

/**
 * ============================================================
 * DUTY STATIONS
 *
 * Currently this is a common list available after a
 * military rank has been selected.
 * ============================================================
 */

export const MILITARY_DUTY_STATIONS:
  string[] = [
  'Joint Base Lewis-McChord, WA',
  'Fort Liberty, NC',
  'Fort Cavazos, TX',
  'San Diego, CA',
  'Washington, DC',
  'San Antonio, TX',
];

/**
 * ============================================================
 * MOCK BASE BAH RATES
 * ============================================================
 */

const BASE_RATES:
  Record<string, number> = {
  'E-1': 850,
  'E-2': 950,
  'E-3': 1050,
  'E-4': 1200,
  'E-5': 1800,
  'E-6': 2000,
  'E-7': 2200,
  'E-8': 2400,
  'E-9': 2600,

  'W-1': 2300,
  'W-2': 2500,
  'W-3': 2700,
  'W-4': 2900,
  'W-5': 3100,

  'O-1': 2100,
  'O-2': 2300,
  'O-3': 2800,
  'O-4': 3200,
  'O-5': 3600,
  'O-6': 4000,
  'O-7': 4200,
  'O-8': 4500,
  'O-9': 4800,
  'O-10': 5200,
};

/**
 * ============================================================
 * BAH CALCULATION
 * ============================================================
 */

export function calculateBAH(
  rank: string,
  zipCode: string,
  withDependents: boolean,
): {
  monthlyRate: number;
  location: string;
} {
  const baseRate =
    BASE_RATES[rank] || 1500;

  let zipModifier = 1.0;

  const zip =
    parseInt(zipCode, 10);

  /*
   * Washington DC
   */
  if (
    zip >= 20000 &&
    zip < 20600
  ) {
    zipModifier = 1.4;
  }

  /*
   * San Diego
   */
  else if (
    zip >= 92000 &&
    zip < 92200
  ) {
    zipModifier = 1.3;
  }

  /*
   * San Antonio
   */
  else if (
    zip >= 78000 &&
    zip < 78300
  ) {
    zipModifier = 1.1;
  }

  /*
   * Fort Liberty
   */
  else if (
    zip >= 28300 &&
    zip < 28400
  ) {
    zipModifier = 1.05;
  }

  /*
   * Fort Cavazos
   */
  else if (
    zip >= 76500 &&
    zip < 76800
  ) {
    zipModifier = 1.15;
  }

  /*
   * Joint Base Lewis-McChord
   */
  else if (
    zip >= 98000 &&
    zip < 98500
  ) {
    zipModifier = 1.2;
  }

  const dependentModifier =
    withDependents
      ? 1.25
      : 1.0;

  const monthlyRate =
    Math.round(
      baseRate *
        zipModifier *
        dependentModifier,
    );

  let location =
    'Unknown Area';

  if (
    zip >= 20000 &&
    zip < 20600
  ) {
    location =
      'Washington, DC';
  }

  else if (
    zip >= 92000 &&
    zip < 92200
  ) {
    location =
      'San Diego, CA';
  }

  else if (
    zip >= 78000 &&
    zip < 78300
  ) {
    location =
      'San Antonio, TX';
  }

  else if (
    zip >= 28300 &&
    zip < 28400
  ) {
    location =
      'Fort Liberty, NC';
  }

  else if (
    zip >= 76500 &&
    zip < 76800
  ) {
    location =
      'Fort Cavazos, TX';
  }

  else if (
    zip >= 98000 &&
    zip < 98500
  ) {
    location =
      'JBLM, WA';
  }

  return {
    monthlyRate,
    location,
  };
}