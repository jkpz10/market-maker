export type EventCategory = 'Food' | 'Drinks' | 'Non-food';
export type EventFilter = 'All' | EventCategory;
export type EventStatus = 'published' | 'draft' | 'closed' | 'completed' | 'cancelled';

export type PublicationMode = 'applications' | 'interest';

export type EventIntakeStatus = 'open' | 'waitlist' | 'closed';

export type MarketEvent = {
  id: string;
  title: string;
  organizer: string;
  startAt: string;
  endAt: string;
  place: string;
  venueAddress?: string;
  locationId: string;
  city: string;
  timeZone: string;
  fee: string;
  categories: EventCategory[];
  accent: string;
  tag: string;
  status: EventStatus;
  publicationMode?: PublicationMode;
  description: string;
  rules: string[];
  applicationDeadline: string;
  applicationCounts: { submitted: number; accepted: number; waitlisted: number; secured: number };
  capacity: number;
  coverImageUrl?: string;
  venuePin?: { latitude: number; longitude: number };
  rentalFee?: number;
  downpayment?: number;
  setupInstructions?: string;
  interestTarget?: number;
};
