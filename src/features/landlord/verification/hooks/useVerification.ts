import { useMemo } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import { useToast } from '@/shared/hooks/useToast';
import { apiErrorMessage } from '@/store/apiError';
import { VERIFICATION_DOCUMENTS } from '../constants/verificationData';
import type { VerificationDocument, VerificationStep, VerificationStepStatus } from '../types/verification.types';
import {
  useGetMyVerificationQuery,
  useSubmitVerificationMutation,
  useUploadVerificationDocMutation,
} from '../services/verificationApi';

const shortDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : undefined;

export function useVerification() {
  const toast = useToast();
  const { data, isLoading, refetch } = useGetMyVerificationQuery();
  const [uploadDoc] = useUploadVerificationDocMutation();
  const [submit] = useSubmitVerificationMutation();

  const uploaded = data?.documents ?? [];
  const approved = data?.status === 'approved';
  const rejected = data?.status === 'rejected';
  const pending = data?.status === 'pending';
  const hasDocs = uploaded.length > 0;
  const reviewed = Boolean(data?.reviewedAt) && !pending;

  const documents = useMemo<VerificationDocument[]>(
    () =>
      VERIFICATION_DOCUMENTS.map((doc) => ({
        ...doc,
        isUploaded: uploaded.some((u) => u.label === doc.label),
      })),
    [uploaded],
  );

  const steps = useMemo<VerificationStep[]>(() => {
    const s = (status: VerificationStepStatus, date?: string) => ({ status, date });
    const submitted = hasDocs ? s('completed', shortDate(data?.submittedAt)) : s('in_progress');
    const review = approved || reviewed ? s('completed', shortDate(data?.reviewedAt)) : hasDocs ? s('in_progress') : s('locked');
    const identity = approved ? s('completed', shortDate(data?.reviewedAt)) : hasDocs ? s('pending') : s('locked');
    const business = approved ? s('completed', shortDate(data?.reviewedAt)) : hasDocs && !reviewed ? s('in_progress') : s('locked');
    const full = approved ? s('completed', shortDate(data?.reviewedAt)) : s('locked');
    return [
      { id: 'vs-1', label: 'Documents Submitted', ...submitted },
      { id: 'vs-2', label: 'Under Review', ...review },
      { id: 'vs-3', label: 'Identity Verified', ...identity },
      { id: 'vs-4', label: 'Business Review', ...business },
      { id: 'vs-5', label: 'Fully Verified', ...full },
    ];
  }, [data, hasDocs, approved, reviewed]);

  const overallProgress = approved
    ? 100
    : hasDocs
      ? Math.min(90, 50 + Math.round((documents.filter((d) => d.isUploaded).length / documents.length) * 30))
      : 10;

  const handleUpload = async (docId: string) => {
    const doc = VERIFICATION_DOCUMENTS.find((d) => d.id === docId);
    if (!doc) return;
    try {
      const picked = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });
      if (picked.canceled || !picked.assets?.[0]) return;
      const file = picked.assets[0];
      await uploadDoc({
        uri: file.uri,
        name: file.name,
        mimeType: file.mimeType ?? undefined,
        label: doc.label,
      }).unwrap();
      toast.success('Document Uploaded', 'Your verification document has been added.');
    } catch (e) {
      toast.error('Upload failed', apiErrorMessage(e, 'Please try again.'));
    }
  };

  const handleSubmitVerification = async () => {
    if (!hasDocs) {
      toast.warning('Documents Required', 'Please upload at least one document first.');
      return;
    }
    try {
      await submit().unwrap();
      toast.success('Verification Submitted', 'Your documents have been submitted for review.');
      await refetch();
    } catch (e) {
      toast.error('Could not submit', apiErrorMessage(e, 'Please try again.'));
    }
  };

  return {
    status: data?.status,
    rejectionReason: data?.rejectionReason ?? null,
    uploadedDocs: uploaded,
    steps,
    documents,
    overallProgress,
    handleUpload,
    handleSubmitVerification,
    loading: isLoading,
    error: null as string | null,
    refetch: () => refetch(),
  };
}