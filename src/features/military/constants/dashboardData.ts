import { QuickAction, Property, Message, Reminder } from "../types/dashboard";

import { Ionicons } from "@expo/vector-icons";

export const QUICK_ACTIONS = [
  { id: "1", title: "Find Housing", icon: "home-outline", gradient: ["#163B73", "#275DAD"] },
  { id: "2", title: "BAH Calculator", icon: "calculator-outline", gradient: ["#275DAD", "#275DAD"] },
  { id: "3", title: "Utilities", icon: "flash-outline", gradient: ["#1E4D8C", "#275DAD"] },
  { id: "4", title: "Spouse Jobs", icon: "briefcase-outline", gradient: ["#0F2D5A", "#275DAD"] },
  { id: "5", title: "Nearby Resources", icon: "map-outline", gradient: ["#1A4480", "#275DAD"] },
  // Added isYellow flag because the icon text needs to be dark instead of white
  { id: "6", title: "AI Assistant", icon: "sparkles-outline", gradient: ["#F4C542", "#F8D97A"], isYellow: true },
];


export const FEATURED_PROPERTIES: Property[] = [
  {
    id: "1",
    name: "Lakewood Heights",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80", // Night house
    price: "$2,450",
    location: "Fort Sam Houston, TX",
    beds: "3 bd",
    baths: "2 ba",
    distance: "1.2 mi",
    verified: true,
  },
  {
    id: "2",
    name: "Stonegate Manor",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80", // Day house
    price: "$1,980",
    location: "Joint Base SA, TX",
    beds: "4 bd",
    baths: "2 ba",
    distance: "2.4 mi",
    verified: true,
  },
  {
    id: "3",
    name: "Presidio Park Villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80", // Bright modern house
    price: "$2,750",
    location: "Randolph AFB, TX",
    beds: "3 bd",
    baths: "3 ba",
    distance: "3.1 mi",
    verified: false,
  },
];
export const RECENT_MESSAGES: Message[] = [
  { id: "1", sender: "Sarah Johnson", message: "Hey! I found a great school district near...", time: "2m ago", initials: "SJ" },
  { id: "2", sender: "Base Housing Office", message: "Your application #4521 has been approved.", time: "1h ago", initials: "BH" },
];

export const UPCOMING_REMINDERS: Reminder[] = [
  { id: "1", title: "Set Up Utilities", subtitle: "Electric & Internet setup", date: "Aug 10", icon: "flash-outline" },
  { id: "2", title: "Change of Address", subtitle: "Submit USPS form", date: "Aug 12", icon: "mail-outline" },
];