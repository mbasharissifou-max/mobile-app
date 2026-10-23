import { useCallback, useMemo } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import { useListPartnerEventsQuery } from '../../events/services/partnerEventsApi';
import { useListPartnerResourcesQuery } from '../../resources/services/partnerResourcesApi';
import { useListPartnerReportsQuery } from '../../reports/services/partnerReportsApi';
import { useGetMyInstallationQuery } from '../../installation/services/partnerInstallationApi';
import { useGetMyJobStatsQuery } from '../../../jobs/services/jobsApi';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { useGetMeQuery, type ApiMe } from '../../../landlord/profile/services/landlordProfileApi';
import { useGetProfileDetailsQuery } from '../../../military/profile/services/profileApi';

/** GET /users/me returns the whole user row; these are the extra fields the partner screens read. */
type PartnerAccount = ApiMe & {
  createdAt?: string;
  status?: string;
  role?: string | null;
};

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
  const meQuery = useGetMeQuery();
  const detailsQuery = useGetProfileDetailsQuery();
  const installationQuery = useGetMyInstallationQuery();
  const eventsQuery = useListPartnerEventsQuery();
  const resourcesQuery = useListPartnerResourcesQuery();
  const reportsQuery = useListPartnerReportsQuery();
  const jobStatsQuery = useGetMyJobStatsQuery();
  const conversationsQuery = useListConversationsQuery();

  const me = meQuery.data as PartnerAccount | undefined;
  const details = detailsQuery.data;
  const installation = installationQuery.data;
  const events = eventsQuery.data;
  const resources = resourcesQuery.data;
  const reports = reportsQuery.data;
  const jobStats = jobStatsQuery.data;
  const conversations = conversationsQuery.data;

  const refetchMe = meQuery.refetch;
  const refetchDetails = detailsQuery.refetch;
  const refetchInstallation = installationQuery.refetch;
  const refetchEvents = eventsQuery.refetch;
  const refetchResources = resourcesQuery.refetch;
  const refetchReports = reportsQuery.refetch;
  const refetchJobStats = jobStatsQuery.refetch;
  const refetchConversations = conversationsQuery.refetch;

  const refetch = useCallback(
    () =>
      Promise.all([
        refetchMe(),
        refetchDetails(),
        refetchInstallation(),
        refetchEvents(),
        refetchResources(),
        refetchReports(),
        refetchJobStats(),
        refetchConversations(),
      ]),
    [refetchMe, refetchDetails, refetchInstallation, refetchEvents, refetchResources, refetchReports, refetchJobStats, refetchConversations],
  );

  // Home needs the account and the lists; a failed side query (say, no
  // installation linked yet) must not hide the rest of the screen.
  const isLoading = meQuery.isLoading || eventsQuery.isLoading || resourcesQuery.isLoading || reportsQuery.isLoading;
  const isError =
    !isLoading &&
    !me &&
    (meQuery.isError || eventsQuery.isError || resourcesQuery.isError || reportsQuery.isError);

  return useMemo(() => {
    const eventItems = events?.items ?? [];
    const families = new Set<string>();
    for (const e of eventItems) {
      for (const a of e.attendees ?? []) {
        if (a.status !== 'cancelled') families.add(a.user?.id ?? a.id);
      }
    }
    const resourceItems = resources?.items ?? [];
    const reportItems = reports?.items ?? [];
    const hours =
      installation?.hoursFrom && installation?.hoursTo
        ? `${installation.hoursFrom} – ${installation.hoursTo}`
        : '';
    const upcomingAll = eventItems
      .filter((e) => e.status === 'published' && new Date(e.endsAt ?? e.startsAt).getTime() >= Date.now())
      .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
    return {
      isLoading,
      isError,
      userId: me?.id ?? user?.id ?? '',
      name: me?.name ?? user?.name ?? '',
      email: me?.email ?? user?.email ?? '',
      phone: me?.phone ?? '',
      avatarUrl: me?.avatarUrl ?? user?.avatarUrl ?? '',
      rank: details?.rank ?? me?.partnerProfile?.rank ?? '',
      title: me?.partnerProfile?.title ?? '',
      baseName: installation?.name ?? '',
      officeAddress: installation?.address ?? '',
      workingHours: hours,
      hasInstallation: !!installation || !!me?.partnerProfile?.installationId,
      isVerified: Boolean(me?.idVerified),
      accountStatus: me?.status ?? '',
      memberSince: me?.createdAt ?? '',
      familiesServed: families.size,
      activeResources: resourceItems.filter((r) => r.isPublished).length,
      openReports: reportItems.filter((r) => r.status === 'pending').length,
      publishedJobs: jobStats?.activeJobs ?? 0,
      unreadMessages: (conversations ?? []).reduce((sum, c) => sum + (c.unreadCount ?? 0), 0),
      eventsHosted: eventItems.filter((e) => e.status === 'published').length,
      upcomingEventsCount: upcomingAll.length,
      upcomingEvents: upcomingAll.slice(0, 3),
      refetch,
    };
  }, [me, user, details, installation, events, resources, reports, jobStats, conversations, refetch, isLoading, isError]);
}
