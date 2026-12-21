export type EventCategory = 'Food' | 'Drinks' | 'Non-food';
export type EventFilter = 'All' | EventCategory;
export type EventStatus = 'published' | 'draft' | 'closed' | 'completed' | 'cancelled';

export type MarketEvent = {
  id: string;
  title: string;
  organizer: string;
  startAt: string;
  endAt: string;
  place: string;
  locationId: string;
  city: string;
  timeZone: string;
  fee: string;
  categories: EventCategory[];
  accent: string;
  tag: string;
  status: EventStatus;
};
