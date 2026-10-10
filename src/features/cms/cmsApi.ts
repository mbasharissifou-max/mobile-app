// Content managed from the admin dashboard (CMS pages).
// GET /cms/:slug is public. Slugs: terms-of-service, privacy-policy, faq, about-us, contact.
//
// FAQ format in the dashboard editor (blank line between items):
//   Q: How is BAH calculated?
//   A: BAH depends on rank, ZIP code and dependents...
//
// Terms / Privacy: a short line without a final period (or starting with "# ")
// becomes a heading; everything else is a paragraph. Blank lines separate blocks.

import { useMemo } from 'react';
import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../store/baseQuery';

export interface ApiCmsPage {
  slug: string;
  title: string;
  content: string;
  updatedAt?: string;
}

export const cmsApi = createApi({
  reducerPath: 'cmsApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    getCmsPage: builder.query<ApiCmsPage, string>({
      query: (slug) => ({ url: `/cms/${slug}`, method: 'GET' }),
    }),
  }),
});

export const { useGetCmsPageQuery } = cmsApi;

export interface CmsBlock {
  kind: 'heading' | 'paragraph';
  text: string;
}

export function parseCmsBlocks(content: string): CmsBlock[] {
  return content
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((text): CmsBlock => {
      if (text.startsWith('#')) return { kind: 'heading', text: text.replace(/^#+\s*/, '') };
      const isShortTitle = !text.includes('\n') && text.length <= 80 && !/[.!?]$/.test(text);
      return { kind: isShortTitle ? 'heading' : 'paragraph', text };
    });
}

export interface CmsFaq {
  id: string;
  question: string;
  answer: string;
}

export function parseCmsFaq(content: string): CmsFaq[] {
  const items: CmsFaq[] = [];
  for (const chunk of content.split(/\n\s*\n(?=\s*Q:)/i)) {
    const match = chunk.trim().match(/^Q:\s*([\s\S]*?)\n\s*A:\s*([\s\S]*)$/i);
    if (match && match[1].trim() && match[2].trim()) {
      items.push({ id: `cms-faq-${items.length + 1}`, question: match[1].trim(), answer: match[2].trim() });
    }
  }
  return items;
}

/** The CMS text for a page, or null while loading / when the page has no text yet. */
export function useCmsPage(slug: string): ApiCmsPage | null {
  const { data } = useGetCmsPageQuery(slug);
  return data && data.content.trim() ? data : null;
}

/** FAQ items from the dashboard when it has valid "Q:/A:" items, otherwise the built-in ones. */
export function useCmsFaqItems<T extends CmsFaq>(fallback: T[]): (T | CmsFaq)[] {
  const page = useCmsPage('faq');
  return useMemo(() => {
    const parsed = page ? parseCmsFaq(page.content) : [];
    return parsed.length > 0 ? parsed : fallback;
  }, [page, fallback]);
}
