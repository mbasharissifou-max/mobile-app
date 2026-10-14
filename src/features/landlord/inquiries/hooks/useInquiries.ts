import { useState, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { Inquiry, InquiryStatus } from '../types/inquiry.types';
import {
  useAcceptInquiryMutation,
  useListMyInquiriesQuery,
  useRejectInquiryMutation,
  type ApiInquiry,
} from '../services/inquiriesApi';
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
    familySize: i.familySize ?? 1,
    message: i.message ?? '',
    status: i.status,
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

  const handleAccept = (id: string) => {
    void accept(id);
  };
  const handleReject = (id: string) => {
    void reject(id);
  };
  const handleChat = (inquiry: Inquiry) => {
    router.push(`/(landlord)/inquiries/chat/${inquiry.conversationId}` as any);
  };

  return {
    inquiries,
    activeTab,
    filteredInquiries,
    setActiveTab,
    handleAccept,
    handleReject,
    handleChat,
    loading: isLoading,
    error: error ? 'Could not load inquiries' : (null as string | null),
    refetch: () => refetch(),
  };
}