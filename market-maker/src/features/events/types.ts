export type EventCategory = "Food" | "Drinks" | "Non-food";
export type EventFilter = "All" | EventCategory;

export type MarketEvent = {
  id: string;
  title: string;
  organizer: string;
  date: string;
  day: string;
  place: string;
  fee: string;
  categories: EventCategory[];
  accent: string;
  tag: string;
};
