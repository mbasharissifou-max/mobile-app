import { useListAnnouncementsQuery } from './announcementsApi';

export function useAnnouncements(limit?: number) {
  const query = useListAnnouncementsQuery();
  const all = query.data ?? [];
  return {
    announcements: limit ? all.slice(0, limit) : all,
    total: all.length,
    loading: query.isLoading,
    error: query.isError,
    refetch: async () => {
      await query.refetch();
    },
  };
}

export const isHighPriority = (p: string) => p === 'high' || p === 'urgent';

export const formatAnnouncementDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';
