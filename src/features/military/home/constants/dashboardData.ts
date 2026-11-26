import { QuickAction, Property, Message, Reminder } from "../types/home.types";
import { colors } from '../../../../shared/theme';

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "1", title: "Find Housing", icon: "home-outline", gradient: [colors.primary, colors.primaryLight] , route: '/(military)/properties'},
  { id: "2", title: "Services", icon: "storefront-outline", gradient: [colors.primary, colors.primaryDark] , route: '/(military)/services'},
  { id: "3", title: "BAH Calculator", icon: "calculator-outline", gradient: [colors.primaryLight, colors.primaryLight] , route: '/(military)/bah'},
  { id: "4", title: "Events", icon: "calendar-outline", gradient: [colors.primaryDark, colors.primaryLight] , route: '/(military)/events'},
  { id: "5", title: "Spouse Jobs", icon: "briefcase-outline", gradient: [colors.primaryDarker, colors.primaryLight] , route: '/(military)/jobs'},
  { id: "6", title: "Nearby Resources", icon: "map-outline", gradient: [colors.primaryMedium, colors.primaryLight] , route: '/(military)/resources'},
  { id: "7", title: "AI Assistant", icon: "sparkles-outline", gradient: [colors.accent, colors.accentXLight], isYellow: true, route: '/(military)/ai' },
];

export const FEATURED_PROPERTIES: Property[] = [
  {
    id: "1",
    name: "Lakewood Heights",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80",
    price: "$2,450",
    location: "Fort Sam Houston, TX",
    beds: "3 bd",
    baths: "2 ba",
    distance: "1.2 mi",
    verified: true,
    isSaved: false,
  },
  {
    id: "2",
    name: "Stonegate Manor",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80",
    price: "$1,980",
    location: "Joint Base SA, TX",
    beds: "4 bd",
    baths: "2 ba",
    distance: "2.4 mi",
    verified: true,
    isSaved: false,
  },
  {
    id: "3",
    name: "Presidio Park Villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80",
    price: "$2,750",
    location: "Randolph AFB, TX",
    beds: "3 bd",
    baths: "3 ba",
    distance: "3.1 mi",
    verified: false,
    isSaved: false,
  },
];

export const RECENT_MESSAGES: Message[] = [
  {
    id: "1",
    conversationId: "conv-1",
    sender: "Sarah Johnson",
    message: "Yes, the unit is available from August 1st. Would you like to schedule a tour?",
    time: "2m ago",
    initials: "SJ",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    unreadCount: 3,
  },
  {
    id: "2",
    conversationId: "conv-2",
    sender: "Base Housing Office",
    message: "Your application #4521 has been approved.",
    time: "1h ago",
    initials: "BH",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
  },
];


export const UPCOMING_REMINDERS: Reminder[] = [
  {
    id: "1",
    title: "Electricity Setup",
    date: "Tomorrow",
    dotColor: colors.error,
    textColor: colors.error,
    taskId: "1",
  },
  {
    id: "2",
    title: "School Registration",
    date: "Friday",
    dotColor: colors.warning,
    textColor: colors.warning,
    taskId: "2",
  },
  {
    id: "3",
    title: "Storage Reservation",
    date: "Next Week",
    dotColor: colors.primary,
    textColor: colors.primary,
    taskId: "3",
  },
  {
    id: "4",
    title: "Storage Reservation",
    date: "Next Week",
    dotColor: colors.primary,
    textColor: colors.primary,
    taskId: "4",
  },
];