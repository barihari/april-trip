import { TripEvent } from "./types";

export const TRIP_EVENTS: TripEvent[] = [
  // ─── YOUR TRIP ────────────────────────────────────────────────────────────
  {
    id: "you-casablanca-arrive",
    person: "you",
    startDate: "2026-04-20",
    endDate: "2026-04-20",
    location: "Casablanca",
    description: "Arrive in Casablanca",
    transport: "plane",
    confirmed: true,
    emoji: "✈️",
  },
  {
    id: "you-sahara",
    person: "you",
    startDate: "2026-04-21",
    endDate: "2026-04-24",
    location: "Sahara Desert",
    description: "Sahara Desert experience",
    transport: null,
    confirmed: true,
    emoji: "🐪",
  },
  {
    id: "you-marrakech-train",
    person: "you",
    startDate: "2026-04-21",
    endDate: "2026-04-21",
    location: "Marrakech",
    description: "Train from Casablanca to Marrakech",
    transport: "train",
    confirmed: true,
    emoji: "🚂",
  },
  {
    id: "you-casablanca-return",
    person: "you",
    startDate: "2026-04-24",
    endDate: "2026-04-24",
    location: "Casablanca",
    description: "Train back from Marrakech to Casablanca",
    transport: "train",
    confirmed: true,
    emoji: "🚂",
  },
  {
    id: "you-nice-fly",
    person: "you",
    startDate: "2026-04-25",
    endDate: "2026-04-25",
    location: "Nice",
    description: "Fly Casablanca → Nice",
    transport: "plane",
    confirmed: false,
    emoji: "✈️",
  },

  // ─── FRIEND'S TRIP ────────────────────────────────────────────────────────
  {
    id: "friend-barcelona-stay",
    person: "friend",
    startDate: "2026-04-22",
    endDate: "2026-04-24",
    location: "Barcelona",
    description: "Barcelona",
    transport: null,
    confirmed: false,
    emoji: "🏙️",
  },
  {
    id: "friend-barcelona-arrive",
    person: "friend",
    startDate: "2026-04-22",
    endDate: "2026-04-22",
    location: "Barcelona",
    description: "Arrive in Barcelona",
    transport: "plane",
    confirmed: false,
    emoji: "✈️",
  },
  {
    id: "friend-rufus-concert",
    person: "friend",
    startDate: "2026-04-24",
    endDate: "2026-04-24",
    location: "Barcelona",
    description: "Rufus Du Sol concert 🎵",
    transport: null,
    confirmed: true,
    emoji: "🎶",
  },
  {
    id: "friend-nice-travel",
    person: "friend",
    startDate: "2026-04-25",
    endDate: "2026-04-25",
    location: "Nice",
    description: "Barcelona → Nice (plane)",
    transport: "plane",
    confirmed: false,
    emoji: "✈️",
  },

  // ─── TOGETHER ─────────────────────────────────────────────────────────────
  {
    id: "together-riviera",
    person: "together",
    startDate: "2026-04-25",
    endDate: "2026-04-28",
    location: "French Riviera",
    description: "French Riviera by train — Nice to Monaco",
    transport: "train",
    confirmed: false,
    emoji: "🌊",
  },
  {
    id: "together-nice",
    person: "together",
    startDate: "2026-04-25",
    endDate: "2026-04-25",
    location: "Nice",
    description: "Arrive in Nice, meet up!",
    transport: null,
    confirmed: false,
    emoji: "👯‍♀️",
  },
  {
    id: "together-monaco",
    person: "together",
    startDate: "2026-04-28",
    endDate: "2026-04-28",
    location: "Monaco",
    description: "Monaco",
    transport: "train",
    confirmed: false,
    emoji: "🎲",
  },

  // ─── FLY HOME ──────────────────────────────────────────────────────────────
  {
    id: "together-fly-home",
    person: "together",
    startDate: "2026-04-29",
    endDate: "2026-04-30",
    location: "Home",
    description: "Fly Nice → Home",
    transport: "plane",
    confirmed: false,
    emoji: "✈️",
  },
];

// All distinct days in the trip range (Apr 20 – Apr 29)
export const TRIP_START = "2026-04-20";
export const TRIP_END = "2026-04-30";

export function getEventsForDate(date: string): TripEvent[] {
  return TRIP_EVENTS.filter(
    (e) => e.startDate <= date && e.endDate >= date
  );
}

export function getTripDays(): string[] {
  const days: string[] = [];
  const start = new Date(TRIP_START);
  const end = new Date(TRIP_END);
  const cur = new Date(start);
  while (cur <= end) {
    days.push(cur.toISOString().split("T")[0]);
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

export const PERSON_CONFIG = {
  you: {
    label: "Saleena (Morocco)",
    color: "teal",
    bg: "bg-teal-500",
    bgLight: "bg-teal-100",
    bgDark: "dark:bg-teal-900/40",
    text: "text-teal-700",
    textDark: "dark:text-teal-300",
    border: "border-teal-400",
    pill: "bg-teal-500 text-white",
    bar: "bg-teal-500",
  },
  friend: {
    label: "Claire (Barcelona)",
    color: "rose",
    bg: "bg-rose-500",
    bgLight: "bg-rose-100",
    bgDark: "dark:bg-rose-900/40",
    text: "text-rose-700",
    textDark: "dark:text-rose-300",
    border: "border-rose-400",
    pill: "bg-rose-500 text-white",
    bar: "bg-rose-500",
  },
  together: {
    label: "Together (French Riviera)",
    color: "violet",
    bg: "bg-violet-500",
    bgLight: "bg-violet-100",
    bgDark: "dark:bg-violet-900/40",
    text: "text-violet-700",
    textDark: "dark:text-violet-300",
    border: "border-violet-400",
    pill: "bg-violet-500 text-white",
    bar: "bg-violet-500",
  },
} as const;
