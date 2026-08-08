export interface BAHFormValues {
  rank: string;
  zipCode: string;
  withDependents: boolean;
  yearsOfService: number;
}

export interface BAHResult {
  monthlyRate: number;
  location: string;
  rateType: string;
  breakdown: {
    housingRate: number;
    partialBAH: number;
    yourRate: number;
  };
}

export interface MilitaryRank {
  id: string;
  label: string;
  category: 'enlisted' | 'warrant' | 'officer';
}