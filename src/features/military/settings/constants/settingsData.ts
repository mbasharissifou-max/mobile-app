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
    question: 'What is HouseOps?',
    answer: 'HouseOps is a military relocation platform designed to help service members and their families find housing, calculate BAH rates, connect utilities, and manage their PCS moves — all in one place.',
  },
  {
    id: 'faq-2',
    question: 'How is BAH calculated?',
    answer: 'BAH (Basic Allowance for Housing) is determined by the Department of Defense based on your rank, dependency status, and duty station zip code. Our calculator uses the latest published rates to give you an estimate. Always verify with your finance office for official rates.',
  },
  {
    id: 'faq-3',
    question: 'Are the property listings verified?',
    answer: 'Properties marked with a "Verified" badge have been reviewed by our team and the listing landlord has provided documentation. However, we always recommend conducting your own due diligence before signing a lease.',
  },
  {
    id: 'faq-4',
    question: 'How do I connect utilities through HouseOps?',
    answer: 'Navigate to the Utilities section from your home screen or quick actions. You can browse providers by category (electricity, water, gas, internet), compare rates, and connect services directly. We partner with military-friendly providers who offer special rates.',
  },
  {
    id: 'faq-5',
    question: 'Can my spouse use HouseOps for job searching?',
    answer: 'Yes! Our Spouse Jobs section features military-friendly employers who participate in the Military Spouse Employment Partnership (MSEP). You can filter by remote, part-time, and full-time positions.',
  },
  {
    id: 'faq-6',
    question: 'Is my personal information secure?',
    answer: 'HouseOps uses industry-standard encryption to protect your data. We never sell your personal information to third parties. You can review our Privacy Policy for details on how we collect, use, and protect your data.',
  },
  {
    id: 'faq-7',
    question: 'How do I update my duty station?',
    answer: 'Go to Profile → Edit Profile and update your "Current Duty Station" field. This will refresh your property recommendations, BAH calculations, and nearby resources based on your new location.',
  },
  {
    id: 'faq-8',
    question: 'What does the AI Assistant do?',
    answer: 'Our AI Assistant can help answer questions about your PCS move, BAH rates, neighborhood recommendations, and spouse employment. It uses your profile information to provide personalized suggestions.',
  },
  {
    id: 'faq-9',
    question: 'How do I save properties?',
    answer: 'Tap the heart icon on any property card to save it to your favorites. You can view all saved properties from your profile stats. Saved properties are synced to your account so you can access them across devices.',
  },
  {
    id: 'faq-10',
    question: 'Who can I contact for support?',
    answer: 'You can reach our support team through the Help Center, by emailing support@houseops.com, or by using the in-app chat. We typically respond within 24 hours. For urgent issues, call our support line at 1-800-HOUSEOPS.',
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