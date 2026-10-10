import { useMemo } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import { useListPartnerEventsQuery } from '../../events/services/partnerEventsApi';
import { useListPartnerResourcesQuery } from '../../resources/services/partnerResourcesApi';
import { useListPartnerReportsQuery } from '../../reports/services/partnerReportsApi';
import { useGetMyInstallationQuery } from '../../installation/services/partnerInstallationApi';
import { useGetMyJobStatsQuery } from '../../../jobs/services/jobsApi';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { useGetMeQuery } from '../../../landlord/profile/services/landlordProfileApi';
import { useGetProfileDetailsQuery } from '../../../military/profile/services/profileApi';

/**
 * Everything the partner home and profile screens show, worked out from the
 * partner's own data:
 * - familiesServed: different families that signed up for their events
 * - activeResources: published resources
 * - openReports: reports still pending
 * - publishedJobs: active job listings
 */
export function usePartnerOverview() {
  const { user } = useAuth();
  const { data: me } = useGetMeQuery();
  const { data: details } = useGetProfileDetailsQuery();
  const { data: installation } = useGetMyInstallationQuery();
  const { data: events } = useListPartnerEventsQuery();
  const { data: resources } = useListPartnerResourcesQuery();
  const { data: reports } = useListPartnerReportsQuery();
  const { data: jobStats } = useGetMyJobStatsQuery();
  const { data: conversations } = useListConversationsQuery();

  return useMemo(() => {
    const eventItems = events?.items ?? [];
    const families = new Set<string>();
    for (const e of eventItems) {
      for (const a of e.attendees ?? []) {
        if (a.status !== 'cancelled') families.add(a.id);
      }
    }
    const resourceItems = resources?.items ?? [];
    const reportItems = reports?.items ?? [];
    return {
      userId: me?.id ?? user?.id ?? '',
      name: me?.name ?? user?.name ?? '',
      email: me?.email ?? user?.email ?? '',
      phone: me?.phone ?? '',
      rank: details?.rank ?? me?.partnerProfile?.rank ?? '',
      baseName: installation?.name ?? '',
      isVerified: Boolean(me?.idVerified),
      familiesServed: families.size,
      activeResources: resourceItems.filter((r) => r.isPublished).length,
      openReports: reportItems.filter((r) => r.status === 'pending').length,
      publishedJobs: jobStats?.activeJobs ?? 0,
      unreadMessages: (conversations ?? []).reduce((sum, c) => sum + (c.unreadCount ?? 0), 0),
      eventsHosted: eventItems.filter((e) => e.status === 'published').length,
      upcomingEvents: eventItems
        .filter((e) => e.status === 'published' && new Date(e.startsAt).getTime() >= Date.now())
        .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
        .slice(0, 3),
    };
  }, [me, user, details, installation, events, resources, reports, jobStats, conversations]);
}
