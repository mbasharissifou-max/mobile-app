import {
  useCallback,
  useState,
} from 'react';

import type {
  BAHResult,
} from '../types/bah.types';

import {
  calculateBAH,
} from '../constants/bahData';

import {
  useToast,
} from '@/shared/hooks/useToast';

export function useBAHCalculator() {
  const toast =
    useToast();

  const [
    rank,
    setRank,
  ] = useState('');

  const [
    dutyStation,
    setDutyStation,
  ] = useState('');

  const [
    zipCode,
    setZipCode,
  ] = useState('');

  const [
    withDependents,
    setWithDependents,
  ] = useState(true);

  const [
    yearsOfService,
    setYearsOfService,
  ] = useState(1);

  const [
    result,
    setResult,
  ] =
    useState<BAHResult | null>(
      null,
    );

  const [
    showResult,
    setShowResult,
  ] = useState(false);

  const handleCalculate =
    useCallback(() => {
      if (!rank) {
        toast.error(
          'Please select a military rank',
        );

        return;
      }

      if (!dutyStation) {
        toast.error(
          'Please select a duty station',
        );

        return;
      }

      if (
        !zipCode ||
        zipCode.length !== 5
      ) {
        toast.error(
          'Please enter a valid 5-digit ZIP code',
        );

        return;
      }

      const calculation =
        calculateBAH(
          rank,
          zipCode,
          withDependents,
        );

      const bahResult:
        BAHResult = {
        monthlyRate:
          calculation.monthlyRate,

        /*
         * User-selected duty station
         * is what should be displayed.
         */
        location: dutyStation,

        rateType:
          withDependents
            ? 'With Dependents'
            : 'Without Dependents',

        breakdown: {
          housingRate:
            calculation.monthlyRate,

          partialBAH:
            withDependents
              ? 0
              : Math.round(
                  calculation.monthlyRate *
                    0.05,
                ),

          yourRate:
            calculation.monthlyRate,
        },
      };

      setResult(bahResult);

      setShowResult(true);
    }, [
      rank,
      dutyStation,
      zipCode,
      withDependents,
      toast,
    ]);

  const reset =
    useCallback(() => {
      setRank('');

      setDutyStation('');

      setZipCode('');

      setWithDependents(true);

      setYearsOfService(1);

      setResult(null);

      setShowResult(false);
    }, []);

  return {
    rank,
    setRank,

    dutyStation,
    setDutyStation,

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