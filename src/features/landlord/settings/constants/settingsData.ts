import type { FAQItem, TopicCard } from '../types/settings.types';

export const HELP_TOPICS: TopicCard[] = [
  { id: 'housing', emoji: '🏠', label: 'Housing', color: '#3B82F6' },
  { id: 'bah', emoji: '💰', label: 'BAH', color: '#22C55E' },
  { id: 'pcs', emoji: '📋', label: 'PCS', color: '#8B5CF6' },
  { id: 'utilities', emoji: '⚡', label: 'Utilities', color: '#F59E0B' },
  { id: 'jobs', emoji: '💼', label: 'Jobs', color: '#06B6D4' },
  { id: 'ai', emoji: '🤖', label: 'AI Assistant', color: '#EC4899' },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I list a property?',
    answer: 'Open the Properties tab and tap "Add Property". Fill in the details, add photos and any documents, then submit it for review. Once our team approves it, the listing goes live for military families to find.',
  },
  {
    id: 'faq-2',
    question: 'Why is my listing still pending?',
    answer: 'Every listing is reviewed before it is published. If something needs to change, you will get a notification with the reason so you can edit the listing and submit it again.',
  },
  {
    id: 'faq-3',
    question: 'How do I get a Verified Business badge?',
    answer: 'Go to Verification and upload the requested documents (for example your business license and a government ID). Once they are approved, your profile and listings show the verified badge, which builds trust with military families.',
  },
  {
    id: 'faq-4',
    question: 'What happens when a military family sends an inquiry?',
    answer: 'You receive a notification and the inquiry appears in the Inquiries tab. You can accept or decline it, and open a chat with the family at any time to answer questions or arrange a viewing.',
  },
  {
    id: 'faq-5',
    question: 'How do I mark a property as occupied or vacant?',
    answer: 'Open the property from the Properties tab and update its status. Occupied properties count toward your occupancy rate and monthly revenue in Analytics.',
  },
  {
    id: 'faq-6',
    question: 'How are views, inquiries and revenue calculated in Analytics?',
    answer: 'Views count each time a family opens your listing, inquiries are the requests you receive, and revenue is the monthly rent of your occupied properties. The charts show the last six months.',
  },
  {
    id: 'faq-7',
    question: 'Can I duplicate or delete a listing?',
    answer: 'Yes. On any property card use Duplicate to save a copy as a draft, or Delete to remove it. Deleting a listing cannot be undone.',
  },
  {
    id: 'faq-8',
    question: 'How do I update my business details and photos?',
    answer: 'Go to Profile and open your business profile. You can change your profile photo and cover photo and edit your company name, phone, website, address, license number, experience and description. Your sign-in email cannot be changed.',
  },
  {
    id: 'faq-9',
    question: 'Is my personal information secure?',
    answer: 'HouseOps uses industry-standard encryption to protect your data and never sells your personal information. See the Privacy Policy for the details.',
  },
];

export const ABOUT_STATS = [
  { value: '50K+', label: 'Military Families' },
  { value: '12K+', label: 'Verified Properties' },
  { value: '98%', label: 'Satisfaction' },
];

export const POPULAR_ARTICLES = [
  { id: 'art-1', title: 'How to read your BAH rate table' },
  { id: 'art-2', title: 'PCS move timeline checklist' },
  { id: 'art-3', title: 'Understanding military spouse employment rights' },
];