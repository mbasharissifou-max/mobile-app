import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/shared/hooks/useToast';

import {
  VERIFICATION_STEPS,
  VERIFICATION_DOCUMENTS,
  OVERALL_PROGRESS,
} from '../constants/verificationData';

export function useVerification() {
  const toast = useToast();
const router = useRouter();
  const [documents, setDocuments] = useState(
    VERIFICATION_DOCUMENTS
  );

  const handleUpload = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              isUploaded: true,
            }
          : doc
      )
    );

    toast.success(
      'Document Uploaded',
      'Your verification document has been added.'
    );
  };

const handleSubmitVerification = () => {
  const allUploaded = documents.every(
    (doc) => doc.isUploaded
  );

  if (!allUploaded) {
    toast.warning(
      'Documents Required',
      'Please upload all property verification documents first.'
    );
    return;
  }

  toast.success(
    'Verification Submitted',
    'Your documents have been submitted for review.'
  );

  router.replace('/(landlord)/properties' as any);
};

  return {
    steps: VERIFICATION_STEPS,
    documents,
    overallProgress: OVERALL_PROGRESS,
    handleUpload,
    handleSubmitVerification,
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}