import { useState, useMemo, useCallback } from 'react';
import type { FAQItem } from '../types/settings.types';
import { FAQ_ITEMS } from '../constants/settingsData';

export function useFAQ() {
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFAQs = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_ITEMS;
    const query = searchQuery.toLowerCase();
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(query) ||
        f.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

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
