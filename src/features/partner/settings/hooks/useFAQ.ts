import { useState, useMemo, useCallback } from 'react';
import type { FAQItem } from '../types/settings.types';
import { FAQ_ITEMS } from '../constants/settingsData';
import { useCmsFaqItems } from '@/features/cms/cmsApi';

export function useFAQ() {
  const faqItems = useCmsFaqItems(FAQ_ITEMS);
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFAQs = useMemo(() => {
    if (!searchQuery.trim()) return faqItems;
    const query = searchQuery.toLowerCase();
    return faqItems.filter(
      (f) =>
        f.question.toLowerCase().includes(query) ||
        f.answer.toLowerCase().includes(query)
    );
  }, [searchQuery, faqItems]);

  const toggleItem = useCallback((id: string) => {
    setOpenItemId((prev) => (prev === id ? null : id));
  }, []);

  return {
    faqs: filteredFAQs,
    openItemId,
    searchQuery,
    setSearchQuery,
    toggleItem,
  };
}