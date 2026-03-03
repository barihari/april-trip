export type Person = "you" | "friend" | "together";

export type Transport = "plane" | "train" | "car" | "ferry" | null;

export interface TripEvent {
  id: string;
  person: Person;
  startDate: string; // "YYYY-MM-DD"
  endDate: string;   // "YYYY-MM-DD" (same as startDate for single-day events)
  location: string;
  description: string;
  transport: Transport; // how you ARRIVE at this location
  confirmed: boolean;
  emoji?: string;
}
