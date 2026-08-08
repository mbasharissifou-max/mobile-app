import { useState, useCallback } from 'react';
import type { BAHResult } from '../types/bah.types';
import { calculateBAH } from '../constants/bahData';
import { useToast } from '@/shared/hooks/useToast';

export function useBAHCalculator() {
  const toast = useToast();

  const [rank, setRank] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [withDependents, setWithDependents] = useState(true);
  const [yearsOfService, setYearsOfService] = useState(1);

  const [result, setResult] = useState<BAHResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleCalculate = useCallback(() => {
    if (!rank) {
      toast.error('Please select a rank');
      return;
    }
    if (!zipCode || zipCode.length < 5) {
      toast.error('Please enter a valid 5-digit ZIP code');
      return;
    }

    const calc = calculateBAH(rank, zipCode, withDependents);

    const bahResult: BAHResult = {
      monthlyRate: calc.monthlyRate,
      location: calc.location,
      rateType: withDependents ? 'With Dependents' : 'Without Dependents',
      breakdown: {
        housingRate: calc.monthlyRate,
        partialBAH: withDependents ? 0 : Math.round(calc.monthlyRate * 0.05),
        yourRate: calc.monthlyRate,
      },
    };

    setResult(bahResult);
    setShowResult(true);
  }, [rank, zipCode, withDependents, toast]);

  const reset = useCallback(() => {
    setResult(null);
    setShowResult(false);
  }, []);

  return {
    rank,
    setRank,
    zipCode,
    setZipCode,
    withDependents,
    setWithDependents,
    yearsOfService,
    setYearsOfService,
    result,
    showResult,
    handleCalculate,
    reset,
  };
}