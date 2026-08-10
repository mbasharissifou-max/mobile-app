import { VERIFICATION_STEPS, VERIFICATION_DOCUMENTS, OVERALL_PROGRESS } from '../constants/verificationData';

export function useVerification() {
  const handleUpload = (docId: string) => {
    // Toast would go here
  };

  return {
    steps: VERIFICATION_STEPS,
    documents: VERIFICATION_DOCUMENTS,
    overallProgress: OVERALL_PROGRESS,
    handleUpload,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}