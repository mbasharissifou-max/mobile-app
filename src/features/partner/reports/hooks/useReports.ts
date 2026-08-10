import { useState } from 'react';
import { MOCK_REPORTS } from '../constants/reportsData';
export function useReports() {
  const [reports] = useState(MOCK_REPORTS);
  return { reports, loading: false, error: null as string | null, refetch: () => {} };
}