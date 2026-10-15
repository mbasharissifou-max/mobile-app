// src/features/military/properties/hooks/usePropertyApply.ts
//
// "Apply Now" for one listing.
//   - hasApplied  : true once the server says this user already applied
//                   (survives leaving and re-opening the screen).
//   - isApplying  : the request is in flight -> the button is disabled.
//   - checking    : the applied list hasn't arrived yet -> button disabled so
//                   an already-applied listing never flashes as "Apply Now".

import { useCallback, useState } from 'react';
import { useToast } from '@/shared/hooks/useToast';
import {
  useCreateInquiryMutation,
  useGetAppliedPropertyIdsQuery,
} from '../services/propertiesApi';

export function usePropertyApply(propertyId: string) {
  const toast = useToast();

  const { data: appliedIds, isLoading: checking } = useGetAppliedPropertyIdsQuery(undefined, {
    skip: !propertyId,
  });
  const [createInquiry, { isLoading: isApplying }] = useCreateInquiryMutation();

  // Flips the button the instant the call succeeds, before the applied list
  // has refetched. Keyed by id so it never leaks onto another listing.
  const [appliedNow, setAppliedNow] = useState<string | null>(null);

  const hasApplied = appliedNow === propertyId || Boolean(appliedIds?.includes(propertyId));

  const apply = useCallback(async () => {
    if (!propertyId || hasApplied || isApplying || checking) return;
    try {
      await createInquiry({ propertyId }).unwrap();
      setAppliedNow(propertyId);
      toast.success('Application submitted!', 'The landlord will be in touch soon.');
    } catch (e) {
      const err = e as { message?: string; statusCode?: number; code?: string };
      // 409 = the server already has an application from this user.
      if (err.statusCode === 409 || err.code === 'CONFLICT') {
        setAppliedNow(propertyId);
        toast.info('Already applied', 'You have already applied to this property.');
        return;
      }
      toast.error('Could not submit', err.message ?? 'Please try again.');
    }
  }, [propertyId, hasApplied, isApplying, checking, createInquiry, toast]);

  return { hasApplied, isApplying, checking, apply };
}
