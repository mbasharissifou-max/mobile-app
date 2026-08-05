import { QuickAction, Property, Message, Reminder } from "../types/dashboard";

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "1", title: "Find Housing", icon: "home-outline", color: "#275DAD" },
  { id: "2", title: "BAH Calculator", icon: "calculator-outline", color: "#F4B400" },
  { id: "3", title: "School Search", icon: "school-outline", color: "#10B981" },
  { id: "4", title: "Moving Checklist", icon: "clipboard-outline", color: "#8B5CF6" },
  { id: "5", title: "Connect Base", icon: "people-outline", color: "#EC4899" },
  { id: "6", title: "File a Claim", icon: "document-text-outline", color: "#F97316" },
];

export const FEATURED_PROPERTIES: Property[] = [
  { id: "1", name: "Lakewood Heights", location: "Fort Hood, TX", price: "$2,450", beds: 3, baths: 2 },
  { id: "2", name: "Stonegate Manor", location: "Killeen, TX", price: "$1,980", beds: 4, baths: 2.5 },
];

export const RECENT_MESSAGES: Message[] = [
  { id: "1", sender: "Sarah Johnson", message: "Hey! I found a great school district near...", time: "2m ago", initials: "SJ" },
  { id: "2", sender: "Base Housing Office", message: "Your application #4521 has been approved.", time: "1h ago", initials: "BH" },
];

export const UPCOMING_REMINDERS: Reminder[] = [
  { id: "1", title: "Set Up Utilities", subtitle: "Electric & Internet setup", date: "Aug 10", icon: "flash-outline" },
  { id: "2", title: "Change of Address", subtitle: "Submit USPS form", date: "Aug 12", icon: "mail-outline" },
];