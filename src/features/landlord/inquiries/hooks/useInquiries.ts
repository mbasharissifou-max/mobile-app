import { useState, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { MOCK_INQUIRIES } from '../constants/inquiryData';
import { Inquiry, InquiryStatus } from '../types/inquiry.types';

export function useInquiries() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>(MOCK_INQUIRIES);
  const [activeTab, setActiveTab] = useState<InquiryStatus>('new');

  const filteredInquiries = useMemo(
    () => inquiries.filter((i) => i.status === activeTab),
    [inquiries, activeTab]
  );

  const handleAccept = (id: string) => {
    setInquiries((prev) => prev.map((i) => i.id === id ? { ...i, status: 'accepted' as const } : i));
  };

  const handleReject = (id: string) => {
    setInquiries((prev) => prev.map((i) => i.id === id ? { ...i, status: 'rejected' as const } : i));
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
    loading: false,
    error: null as string | null,
    refetch: () => {},
  };
}