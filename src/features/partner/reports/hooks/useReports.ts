import { useMemo } from 'react';
import { useListPartnerReportsQuery, useResolvePartnerReportMutation } from '../services/partnerReportsApi';
import { mapReport, reportStats } from './reportMappers';

export function useReports() {
  const { data, isLoading, error, refetch } = useListPartnerReportsQuery();
  const [resolve] = useResolvePartnerReportMutation();

  const reports = useMemo(() => (data?.items ?? []).map(mapReport), [data]);
  const stats = useMemo(() => reportStats(reports), [reports]);

  return {
    reports,
    stats,
    resolveReport: (id: string) => void resolve(id),
    loading: isLoading,
    error: error ? 'Could not load reports' : (null as string | null),
    refetch: () => void refetch(),
  };
}
