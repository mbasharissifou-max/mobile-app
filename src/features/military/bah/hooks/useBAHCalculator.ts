import {
  useCallback,
  useState,
} from 'react';

import type {
  BAHResult,
} from '../types/bah.types';

import { useLazyLookupBahQuery } from '../services/bahApi';

import {
  useToast,
} from '@/shared/hooks/useToast';

export function useBAHCalculator() {
  const toast =
    useToast();
  const [lookupBah] = useLazyLookupBahQuery();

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

  // City of the chosen duty station — used to look for homes in the right place.
  const [stationCity, setStationCity] = useState('');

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

      lookupBah({ rank, zipCode, withDependents })
        .unwrap()
        .then((rate) => {
          const monthlyRate = Math.round(rate.monthlyRate / 100);
          const bahResult: BAHResult = {
            monthlyRate,
            /*
             * User-selected duty station
             * is what should be displayed.
             */
            location: dutyStation,
            rateType: withDependents ? 'With Dependents' : 'Without Dependents',
            breakdown: {
              housingRate: monthlyRate,
              partialBAH: 0,
              yourRate: monthlyRate,
            },
          };
          setResult(bahResult);
          setShowResult(true);
        })
        .catch((e: { status?: number; data?: { message?: string }; message?: string }) => {
          toast.error(
            'No BAH rate found',
            e?.data?.message ?? e?.message ?? 'We could not find a rate for that rank and ZIP code.',
          );
        });
      return;
    }, [
      rank,
      dutyStation,
      zipCode,
      withDependents,
      toast,
      lookupBah,
    ]);

  const reset =
    useCallback(() => {
      setRank('');

      setDutyStation('');

      setStationCity('');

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

    stationCity,
    setStationCity,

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