import type { SuggestedPrompt } from '../types/ai.types';

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: 'bah',
    emoji: '🏠',
    text: "What's my BAH rate for San Antonio?",
  },
  {
    id: 'checklist',
    emoji: '📋',
    text: 'Help me create a PCS checklist',
  },
  {
    id: 'neighborhoods',
    emoji: '💡',
    text: 'Best neighborhoods near Fort Sam Houston',
  },
  {
    id: 'jobs',
    emoji: '💼',
    text: 'Find jobs for military spouses in TX',
  },
];

export const MOCK_AI_RESPONSES: Record<string, string> = {
  bah: 'Your BAH rate for San Antonio (Fort Sam Houston) as an E-5 with dependents is approximately $1,821/month. Without dependents, it\'s about $1,464/month. Rates can vary by rank and dependency status — I recommend verifying with your finance office or checking the DoD BAH calculator for the most current rates.',
  checklist: 'Here\'s a PCS checklist to get you started:\n\n✅ 90 days out: Notify landlord, request orders, start researching new location\n✅ 60 days out: Schedule TMO move, update DEERS, arrange travel\n✅ 30 days out: Final housing walk-through, forward mail, transfer utilities\n✅ Arrival: Check in to new unit, update driver\'s license, register vehicle\n\nWould you like me to expand on any of these items?',
  neighborhood: 'Great neighborhoods near Fort Sam Houston include:\n\n🏠 Alamo Heights — Excellent schools, 10 min to base\n🏠 Terrell Hills — Family-friendly, affordable\n🏠 Fort Sam Houston (on-base housing) — Zero commute\n🏠 Stone Oak — Newer homes, great amenities\n🏠 Live Oak — Budget-friendly, growing area\n\nEach has different BAH coverage. Want me to break down costs for a specific area?',
  job: 'Here are military spouse-friendly job resources in Texas:\n\n💼 USAJobs — Federal positions with military spouse preference\n💼 Military OneSource — Spouse employment program\n💼 Hiring Heroes — Veteran and spouse job board\n💼 Fort Sam Houston ACS — Employment readiness services\n\nMany Texas employers participate in the Military Spouse Employment Partnership (MSEP). Would you like help with resume tips or interview prep?',
};

export const DEFAULT_AI_RESPONSE = 'I can help you with your PCS move! Here are some things I can assist with:\n\n• BAH rate calculations\n• PCS checklists and timelines\n• Neighborhood recommendations near your base\n• Military spouse job resources\n• Housing search tips\n\nWhat would you like to know?';