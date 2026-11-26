import { useState, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { Inquiry, InquiryStatus } from '../types/inquiry.types';
import {
  useAcceptInquiryMutation,
  useListMyInquiriesQuery,
  useRejectInquiryMutation,
  type ApiInquiry,
} from '../services/inquiriesApi';
import { useToast } from '@/shared/hooks/useToast';
import { timeAgo } from '../../../notifications/notificationsApi';

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((w) => w.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

function mapInquiry(i: ApiInquiry): Inquiry {
  const name = i.military?.name ?? 'Military member';
  return {
    id: i.id,
    militaryName: name,
    militaryRank: 'Military family',
    militaryInitials: initialsOf(name),
    propertyId: i.propertyId,
    propertyName: i.property?.title ?? 'Property',
    moveInDate: i.moveInDate
      ? new Date(i.moveInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : 'Flexible',
    budgetMin: i.budgetMin ?? 0,
    budgetMax: i.budgetMax ?? 0,
    phone: i.phone ?? '',
    familySize: i.familySize ?? 1,
    message: i.message ?? '',
    status: i.status === 'withdrawn' ? 'rejected' : i.status,
    withdrawn: i.status === 'withdrawn',
    conversationId: i.conversationId ?? '',
    submittedAt: timeAgo(i.submittedAt),
  };
}

export function useInquiries() {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useListMyInquiriesQuery();
  const [accept] = useAcceptInquiryMutation();
  const [reject] = useRejectInquiryMutation();
  const [activeTab, setActiveTab] = useState<InquiryStatus>('new');

  const inquiries = useMemo(() => (data ?? []).map(mapInquiry), [data]);
  const filteredInquiries = useMemo(
    () => inquiries.filter((i) => i.status === activeTab),
    [inquiries, activeTab],
  );

  const toast = useToast();
  const [rejectTarget, setRejectTarget] = useState<Inquiry | null>(null);

  const errMsg = (e: unknown) =>
    (e as { message?: string } | undefined)?.message ?? 'Please try again.';

  const handleAccept = async (id: string) => {
    try {
      await accept(id).unwrap();
      toast.success('Inquiry accepted', 'The family has been notified.');
    } catch (e) {
      toast.error('Could not accept', errMsg(e));
    }
  };
  // Rejecting is final, so it asks first (the screen renders the modal).
  const handleReject = (inquiry: Inquiry) => setRejectTarget(inquiry);
  const cancelReject = () => setRejectTarget(null);
  const confirmReject = async () => {
    const target = rejectTarget;
    if (!target) return;
    setRejectTarget(null);
    try {
      await reject(target.id).unwrap();
      toast.success('Inquiry declined', 'The family has been notified.');
    } catch (e) {
      toast.error('Could not decline', errMsg(e));
    }
  };
  const handleChat = (inquiry: Inquiry) => {
    if (!inquiry.conversationId) {
      toast.info('No conversation', 'This inquiry has no message thread yet.');
      return;
    }
    router.push(`/(landlord)/messages/${inquiry.conversationId}` as any);
  };

  return {
    inquiries,
    activeTab,
    filteredInquiries,
    setActiveTab,
    handleAccept,
    handleReject,
    handleChat,
    rejectTarget,
    confirmReject,
    cancelReject,
    loading: isLoading,
    error: error ? 'Could not load inquiries' : (null as string | null),
    refetch: () => refetch(),
  };
}