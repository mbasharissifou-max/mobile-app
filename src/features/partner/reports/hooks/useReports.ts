import { useCallback, useMemo, useState } from 'react';
import { useToast } from '@/shared/hooks/useToast';
import { extractErrorMessage } from '@/shared/utils/apiError';
import {
  useArchivePartnerReportMutation,
  useListPartnerReportsQuery,
  useResolvePartnerReportMutation,
  useUnarchivePartnerReportMutation,
} from '../services/partnerReportsApi';
import { mapReport, reportStats } from './reportMappers';

export type ReportsView = 'active' | 'archived';

export function useReports() {
  const toast = useToast();
  const [view, setView] = useState<ReportsView>('active');
  const [busyId, setBusyId] = useState<string | null>(null);

  // The active list always loads (the stats come from it); the archive only when asked for.
  const activeQuery = useListPartnerReportsQuery();
  const archivedQuery = useListPartnerReportsQuery({ archived: true }, { skip: view !== 'archived' });
  const [resolve] = useResolvePartnerReportMutation();
  const [archive] = useArchivePartnerReportMutation();
  const [unarchive] = useUnarchivePartnerReportMutation();

  const activeReports = useMemo(() => (activeQuery.data?.items ?? []).map(mapReport), [activeQuery.data]);
  const archivedReports = useMemo(() => (archivedQuery.data?.items ?? []).map(mapReport), [archivedQuery.data]);
  const stats = useMemo(() => reportStats(activeReports), [activeReports]);

  const current = view === 'archived' ? archivedQuery : activeQuery;
  const reports = view === 'archived' ? archivedReports : activeReports;

  const run = useCallback(
    async (id: string, action: () => Promise<unknown>, okTitle: string, okText: string, failTitle: string) => {
      if (busyId) return;
      setBusyId(id);
      try {
        await action();
        toast.success(okTitle, okText);
      } catch (e) {
        toast.error(failTitle, extractErrorMessage(e, 'Please try again.'));
      } finally {
        setBusyId(null);
      }
    },
    [busyId, toast],
  );

  const resolveReport = (id: string) =>
    run(id, () => resolve(id).unwrap(), 'Report resolved', 'The reporter has been notified.', 'Could not resolve report');
  const archiveReport = (id: string) =>
    run(id, () => archive(id).unwrap(), 'Report archived', 'You can find it under Archived.', 'Could not archive report');
  const restoreReport = (id: string) =>
    run(id, () => unarchive(id).unwrap(), 'Report restored', 'It is back in your active reports.', 'Could not restore report');

  const refetch = useCallback(async () => {
    await Promise.all([activeQuery.refetch(), view === 'archived' ? archivedQuery.refetch() : Promise.resolve()]);
  }, [activeQuery, archivedQuery, view]);

  return {
    view,
    setView,
    reports,
    stats,
    busyId,
    resolveReport,
    archiveReport,
    restoreReport,
    loading: current.isLoading,
    // The server's own words (for example "you are not linked to an installation yet").
    error: current.isError ? extractErrorMessage(current.error, 'Could not load reports') : (null as string | null),
    refetch,
  };
}
