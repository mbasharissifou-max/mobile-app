import { useMemo, useCallback } from 'react';
import type { Resource } from '../types/resource.types';
import { MOCK_RESOURCES } from '../constants/resourcesData';
import { useToast } from '@/shared/hooks/useToast';

export function useResourceDetails(id: string) {
  const toast = useToast();

  const resource = useMemo(() => {
    return MOCK_RESOURCES.find((r) => r.id === id) || null;
  }, [id]);

  const handleCall = useCallback(() => {
    if (resource) {
      toast.info(`Calling ${resource.phone}...`);
    }
  }, [resource, toast]);

  const handleDirections = useCallback(() => {
    toast.info('Opening Maps...');
  }, [toast]);

  const handleWebsite = useCallback(() => {
    if (resource?.website) {
      toast.info(`Opening ${resource.website}`);
    }
  }, [resource, toast]);

  return {
    resource,
    handleCall,
    handleDirections,
    handleWebsite,
  };
}