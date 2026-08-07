import { QuickAction, Property, Message, Reminder, ChecklistItem } from '../types/home.types';
import { ROUTES } from '../../../constants/routes';

export const QUICK_ACTIONS: QuickAction[] = [
{ id: '1', title: 'Find Housing', icon: 'home-outline', gradient: ['#163B73', '#275DAD'], route: ROUTES.MILITARY.SEARCH },
  { id: '2', title: 'BAH Calculator', icon: 'calculator-outline', gradient: ['#275DAD', '#275DAD'] },
  { id: '3', title: 'Utilities', icon: 'flash-outline', gradient: ['#1E4D8C', '#275DAD'], route: ROUTES.MILITARY.UTILITIES },
  { id: '4', title: 'Spouse Jobs', icon: 'briefcase-outline', gradient: ['#0F2D5A', '#275DAD'], route: ROUTES.MILITARY.JOBS },
  { id: '5', title: 'Nearby Resources', icon: 'map-outline', gradient: ['#1A4480', '#275DAD'], route: ROUTES.MILITARY.RESOURCES },
  { id: '6', title: 'AI Assistant', icon: 'sparkles-outline', gradient: ['#F4C542', '#F8D97A'], isYellow: true, route: ROUTES.MILITARY.AI },
];

export const FEATURED_PROPERTIES: Property[] = [
  { id: '1', name: 'Lakewood Heights', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80', price: '$2,450', location: 'Fort Sam Houston, TX', beds: '3 bd', baths: '2 ba', distance: '1.2 mi', verified: true },
  { id: '2', name: 'Stonegate Manor', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80', price: '$1,980', location: 'Joint Base SA, TX', beds: '4 bd', baths: '2 ba', distance: '2.4 mi', verified: true },
  { id: '3', name: 'Presidio Park Villas', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80', price: '$2,750', location: 'Randolph AFB, TX', beds: '3 bd', baths: '3 ba', distance: '3.1 mi', verified: false },
];

export const RECENT_MESSAGES: Message[] = [
  { id: '1', sender: 'Sarah Johnson', message: 'Yes, the unit is available from August 1st. Would you like to schedule a tour?', time: '2m ago', initials: 'SJ', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80', unreadCount: 3 },
  { id: '2', sender: 'Base Housing Office', message: 'Your application #4521 has been approved.', time: '1h ago', initials: 'BH' },
];

export const UPCOMING_REMINDERS: Reminder[] = [
  { id: '1', title: 'Electricity Setup', date: 'Tomorrow', dotColor: '#EF4444', textColor: '#EF4444' },
  { id: '2', title: 'School Registration', date: 'Friday', dotColor: '#F59E0B', textColor: '#F59E0B' },
  { id: '3', title: 'Storage Reservation', date: 'Next Week', dotColor: '#10B981', textColor: '#10B981' },
];

export const MOVING_CHECKLIST: ChecklistItem[] = [
  { id: '1', title: 'Submit housing application', completed: true, category: 'Housing' },
  { id: '2', title: 'Book moving truck', completed: true, category: 'Moving' },
  { id: '3', title: 'Forward mail to new address', completed: false, category: 'Admin' },
  { id: '4', title: 'Set up electricity', completed: false, category: 'Utilities' },
  { id: '5', title: 'Enroll children in school', completed: false, category: 'Education' },
];