// src/features/auth/hooks/useLandlordVerification.ts
import { useState } from 'react';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import { useCompleteLandlordProfileDocumentsMutation } from '../services/authApi';
import { ROUTES } from '../../../constants/routes';
import { toastError, toastSuccess } from '../../../shared/utils/toast';
import { extractErrorMessage } from '../../../shared/utils/apiError';
import { useAuth } from '../../../shared/context/AuthContext';
import { useLazyGetMeQuery } from '../services/authApi';
export type LandlordDocField =
  | 'businessLicense'
  | 'taxCertificate'
  | 'companyRegistration'
  | 'governmentId'
  | 'passport'
  | 'drivingLicense';

interface PickedDoc {
  uri: string;
  name: string;
  type: string;
}

const BUSINESS_FIELDS: { id: LandlordDocField; label: string }[] = [
  { id: 'businessLicense', label: 'Business License' },
  { id: 'taxCertificate', label: 'Tax Certificate' },
  { id: 'companyRegistration', label: 'Company Registration' },
];

const IDENTITY_FIELDS: { id: LandlordDocField; label: string }[] = [
  { id: 'governmentId', label: 'Government ID' },
  { id: 'passport', label: 'Passport' },
  { id: 'drivingLicense', label: 'Driving License' },
];

export const useLandlordVerification = () => {
   const [documents, setDocuments] = useState<Partial<Record<LandlordDocField, PickedDoc>>>({});
  const [completeLandlordProfileDocuments, { isLoading: isSubmitting }] =
    useCompleteLandlordProfileDocumentsMutation();
  const [triggerGetMe] = useLazyGetMeQuery();
  const { updateUser } = useAuth();

  const businessDocuments = BUSINESS_FIELDS.map((f) => ({
    ...f,
    uploaded: Boolean(documents[f.id]),
  }));
  const identityDocuments = IDENTITY_FIELDS.map((f) => ({
    ...f,
    uploaded: Boolean(documents[f.id]),
  }));
  const totalUploaded = Object.keys(documents).length;

  const pickDocument = async (field: LandlordDocField, label: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets?.length) return;
      const file = result.assets[0];

      // TEMP DEBUG — remove after diagnosing upload issue
      console.log('📄 PICKED FILE:', JSON.stringify(file, null, 2));

      setDocuments((prev) => ({
        ...prev,
        [field]: {
          uri: file.uri,
          name: file.name,
          type: file.mimeType ?? 'application/octet-stream',
        },
      }));
      toastSuccess('Document Selected', `${label} ready to submit.`);
    } catch (err) {
      // TEMP DEBUG — remove after diagnosing upload issue
      console.log('🔴 PICK ERROR:', err);
      toastError('Upload Failed', 'Could not select that file. Please try again.');
    }
  };

  const handleBusinessUpload = (id: string) => {
    const field = BUSINESS_FIELDS.find((f) => f.id === id);
    if (field) pickDocument(field.id, field.label);
  };

  const handleIdentityUpload = (id: string) => {
    const field = IDENTITY_FIELDS.find((f) => f.id === id);
    if (field) pickDocument(field.id, field.label);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    if (totalUploaded === 0) {
      toastError('No Documents', 'Please upload at least one document before submitting.');
      return;
    }
    try {
      const testForm = new FormData();
      const first = Object.values(documents)[0]!;
      testForm.append('businessLicense', {
        uri: first.uri,
        name: first.name,
        type: first.type,
      } as any);

      const token = await (await import('../../../services/tokenStorage')).getStoredAccessToken();

      const rawRes = await fetch('http://localhost:3000/api/v1/users/me/landlord-profile/documents', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: testForm,
      });
      const rawText = await rawRes.text();
      console.log('🧪 RAW UPLOAD STATUS:', rawRes.status);
      console.log('🧪 RAW UPLOAD BODY:', rawText);
    } catch (err: any) {
      console.log('🧪 RAW UPLOAD THREW:', err?.name, err?.message);
    }
    try {
      await completeLandlordProfileDocuments(documents).unwrap();
      const freshUser = await triggerGetMe().unwrap();
      await updateUser(freshUser);
      toastSuccess('Verification Submitted', `${totalUploaded} document${totalUploaded === 1 ? '' : 's'} submitted for review.`);
      router.replace(ROUTES.LANDLORD.HOME);
    } catch (error) {
      // TEMP DEBUG — remove after diagnosing upload issue
      console.log('🔴 SUBMIT ERROR RAW:', JSON.stringify(error, null, 2));
      toastError(extractErrorMessage(error, 'Could not submit your documents. Try again.'));
    }
  };

  return {
    businessDocuments,
    identityDocuments,
    totalUploaded,
    isSubmitting,
    handleBusinessUpload,
    handleIdentityUpload,
    handleSubmit,
  };
};