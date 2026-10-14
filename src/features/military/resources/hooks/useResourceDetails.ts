import { useMemo, useCallback } from 'react';
import { Linking } from 'react-native';
import { useToast } from '@/shared/hooks/useToast';
import { useGetResourceQuery } from '../services/resourcesApi';
import { mapResource } from './useResources';

export function useResourceDetails(id: string) {
  const toast = useToast();
  const { data, refetch } = useGetResourceQuery(id, { skip: !id });
  const resource = useMemo(() => (data ? mapResource(data) : null), [data]);

  const handleCall = useCallback(() => {
    if (!resource?.phone) return;
    Linking.openURL(`tel:${resource.phone.replace(/[^+\d]/g, '')}`).catch(() =>
      toast.error('Could not start the call'),
    );
  }, [resource, toast]);

  const handleDirections = useCallback(() => {
    if (!resource) return;
    const query = resource.lat && resource.lng ? `${resource.lat},${resource.lng}` : encodeURIComponent(resource.address);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`).catch(() =>
      toast.error('Could not open Maps'),
    );
  }, [resource, toast]);

  const handleWebsite = useCallback(() => {
    if (!resource?.website) return;
    const url = /^https?:\/\//i.test(resource.website) ? resource.website : `https://${resource.website}`;
    Linking.openURL(url).catch(() => toast.error('Could not open the website'));
  }, [resource, toast]);

  return { resource, handleCall, handleDirections, handleWebsite, refetch };
}