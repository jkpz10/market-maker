import type { EventCategory, EventFilter, MarketEvent } from '../types';

type FixtureEvent = Omit<MarketEvent, 'startAt' | 'endAt' | 'city' | 'locationId' | 'timeZone'> & {
  startDayOffset: number;
  durationDays: number;
  startOffsetMinutes?: number;
  endOffsetMinutes?: number;
  city?: string;
  locationId?: string;
  timeZone?: string;
};

export const eventCategories: EventFilter[] = ['All', 'Food', 'Drinks', 'Non-food'];
export const DEFAULT_DISCOVERY_LOCATION = {
  city: 'Cagayan de Oro',
  cityId: 'geonames:1721080',
  timeZone: 'Asia/Manila',
} as const;

const fixtureAnchor = new Date();

const fixtureEvents: FixtureEvent[] = [
  {
    id: 'current-market',
    title: 'CDO Weekend Market',
    organizer: 'Habi Collective',
    startDayOffset: 0,
    durationDays: 1,
    startOffsetMinutes: -30,
    endOffsetMinutes: 90,
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Drinks'],
    accent: '#E7DFFF',
    tag: 'Happening now',
    status: 'published',
  },
  {
    id: 'current-multi-day-market',
    title: 'Riverside Makers Weekend',
    organizer: 'Local Loop Events',
    startDayOffset: -1,
    durationDays: 1,
    startOffsetMinutes: -24 * 60,
    endOffsetMinutes: 24 * 60,
    place: 'Gast Park, Uptown',
    fee: '₱900',
    categories: ['Non-food', 'Drinks'],
    accent: '#D7F3D8',
    tag: 'Happening now',
    status: 'published',
  },
  {
    id: 'weekend-market',
    title: 'The Weekend Market',
    organizer: 'Habi Collective',
    startDayOffset: 1,
    durationDays: 2,
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Drinks', 'Non-food'],
    accent: '#E7DFFF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'sunday-social',
    title: 'Sunday Social Club',
    organizer: 'Good Day CDO',
    startDayOffset: 2,
    durationDays: 1,
    place: 'The Loop, Limketkai',
    fee: '₱1,200',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE3C6',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'night-market',
    title: 'Night Market Sessions',
    organizer: 'Local Loop Events',
    startDayOffset: 4,
    durationDays: 2,
    place: 'Gast Park, Uptown',
    fee: '₱1,000',
    categories: ['Food', 'Drinks'],
    accent: '#DCE5FF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'makers-on-the-green',
    title: 'Makers on the Green',
    organizer: 'Habi Collective',
    startDayOffset: 6,
    durationDays: 1,
    place: 'Centrio Ayala Mall',
    fee: '₱900',
    categories: ['Non-food'],
    accent: '#D7F3D8',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'coffee-and-crafts',
    title: 'Coffee & Crafts Weekend',
    organizer: 'Good Day CDO',
    startDayOffset: 9,
    durationDays: 2,
    place: 'The Loop, Limketkai',
    fee: '₱1,300',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE7D2',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'local-bites',
    title: 'Local Bites Market',
    organizer: 'City Market Co.',
    startDayOffset: 12,
    durationDays: 1,
    place: 'Divisoria Plaza',
    fee: '₱1,000',
    categories: ['Food'],
    accent: '#FFE0DF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'sunset-market',
    title: 'Sunset Market Social',
    organizer: 'Local Loop Events',
    startDayOffset: 16,
    durationDays: 1,
    place: 'Gast Park, Uptown',
    fee: '₱1,200',
    categories: ['Food', 'Drinks'],
    accent: '#FFE3C6',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'weekend-picnic',
    title: 'Weekend Picnic Pop-up',
    organizer: 'Habi Collective',
    startDayOffset: 19,
    durationDays: 2,
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Non-food'],
    accent: '#E7DFFF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'uptown-creative',
    title: 'Uptown Creative Market',
    organizer: 'City Market Co.',
    startDayOffset: 23,
    durationDays: 1,
    place: 'SM CDO Uptown',
    fee: '₱1,100',
    categories: ['Non-food', 'Drinks'],
    accent: '#DCE5FF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'food-finds',
    title: 'Food Finds Friday',
    organizer: 'Good Day CDO',
    startDayOffset: 26,
    durationDays: 1,
    place: 'The Loop, Limketkai',
    fee: '₱800',
    categories: ['Food'],
    accent: '#FFE0DF',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'community-market',
    title: 'Community Makers Market',
    organizer: 'Habi Collective',
    startDayOffset: 30,
    durationDays: 2,
    place: 'Centrio Ayala Mall',
    fee: '₱1,250',
    categories: ['Food', 'Non-food'],
    accent: '#D7F3D8',
    tag: 'Applications open',
    status: 'published',
  },
  {
    id: 'closed-market',
    title: 'Previous Market',
    organizer: 'Local Loop Events',
    startDayOffset: -4,
    durationDays: 1,
    place: 'Gast Park, Uptown',
    fee: '₱750',
    categories: ['Food'],
    accent: '#F4E5FF',
    tag: 'Completed',
    status: 'closed',
  },
];

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function toIsoAtLocalTime(date: Date, hours: number, minutes = 0): string {
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export function getFixtureEvents(now = fixtureAnchor): MarketEvent[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const daysRemainingInWeek = 6 - ((today.getDay() + 6) % 7);
  return fixtureEvents.map(
    ({ startDayOffset, durationDays, startOffsetMinutes, endOffsetMinutes, ...event }) => {
      const isTodayFeaturedFixture = event.id === 'weekend-market' || event.id === 'sunday-social';
      const effectiveOffset = isTodayFeaturedFixture
        ? 0
        : event.id === 'night-market'
          ? Math.min(2, daysRemainingInWeek)
          : startDayOffset;
      const startTime =
        startOffsetMinutes !== undefined
          ? new Date(now.getTime() + startOffsetMinutes * 60_000)
          : isTodayFeaturedFixture
            ? new Date(now.getTime() + (event.id === 'weekend-market' ? 60 : 120) * 60_000)
            : addDays(today, effectiveOffset);
      const durationEnd = addDays(startTime, durationDays - 1);
      if (isTodayFeaturedFixture && durationDays === 1) {
        durationEnd.setHours(durationEnd.getHours() + 3);
      }
      const startAt =
        startOffsetMinutes !== undefined || isTodayFeaturedFixture
          ? startTime.toISOString()
          : toIsoAtLocalTime(startTime, 12);
      const endAt =
        endOffsetMinutes !== undefined
          ? new Date(now.getTime() + endOffsetMinutes * 60_000).toISOString()
          : isTodayFeaturedFixture
            ? durationEnd.toISOString()
            : toIsoAtLocalTime(durationEnd, 12);
      return {
        ...event,
        startAt,
        endAt,
        city: event.city ?? DEFAULT_DISCOVERY_LOCATION.city,
        locationId: event.locationId ?? DEFAULT_DISCOVERY_LOCATION.cityId,
        timeZone: event.timeZone ?? DEFAULT_DISCOVERY_LOCATION.timeZone,
      };
    },
  );
}

export async function listPublishedEvents(): Promise<MarketEvent[]> {
  return getFixtureEvents().filter((event) => event.status === 'published');
}

export async function listDiscoverableEvents(): Promise<MarketEvent[]> {
  return getFixtureEvents().filter(
    (event) => event.status === 'published' || event.status === 'closed',
  );
}

export function filterEvents(
  list: MarketEvent[],
  search: string,
  category: EventFilter,
): MarketEvent[] {
  const term = search.trim().toLocaleLowerCase();
  return list.filter((event) => {
    const categoryMatch =
      category === 'All' || event.categories.includes(category as EventCategory);
    const searchMatch =
      !term ||
      `${event.title} ${event.organizer} ${event.place} ${event.city}`
        .toLocaleLowerCase()
        .includes(term);
    return categoryMatch && searchMatch;
  });
}

export function getCurrentWeekEvents(
  list: MarketEvent[],
  now = new Date(),
  city?: string,
  locationId?: string,
): MarketEvent[] {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const weekday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - weekday);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return list.filter((event) => {
    const startAt = new Date(event.startAt);
    const endAt = new Date(event.endAt);
    const matchesCity = locationId
      ? event.locationId === locationId
      : !city || normalizeCity(event.city) === normalizeCity(city);
    return (
      event.status === 'published' &&
      matchesCity &&
      endAt > now &&
      startAt >= start &&
      startAt < end
    );
  });
}

export function getCurrentEvents(
  list: MarketEvent[],
  now: Date,
  city: string,
  locationId?: string,
): MarketEvent[] {
  const nowMs = now.getTime();
  return list
    .filter((event) => {
      if (!isCurrentEventCandidate(event, city, locationId)) return false;
      const startAt = Date.parse(event.startAt);
      const endAt = Date.parse(event.endAt);
      return (
        Number.isFinite(startAt) && Number.isFinite(endAt) && startAt <= nowMs && nowMs < endAt
      );
    })
    .sort((left, right) => {
      const endDifference = Date.parse(left.endAt) - Date.parse(right.endAt);
      return endDifference || left.id.localeCompare(right.id);
    });
}

export function getNextCurrentEventBoundary(
  list: MarketEvent[],
  now: Date,
  city: string,
  locationId?: string,
): number | null {
  const nowMs = now.getTime();
  let nextBoundary: number | null = null;
  for (const event of list) {
    if (!isCurrentEventCandidate(event, city, locationId)) continue;
    const startAt = Date.parse(event.startAt);
    const endAt = Date.parse(event.endAt);
    if (!Number.isFinite(startAt) || !Number.isFinite(endAt) || endAt <= startAt) continue;
    for (const boundary of [startAt, endAt]) {
      if (boundary > nowMs && (nextBoundary === null || boundary < nextBoundary)) {
        nextBoundary = boundary;
      }
    }
  }
  return nextBoundary;
}

export function getDiscoverSections(
  list: MarketEvent[],
  now: Date,
  city: string,
  locationId?: string,
): { currentEvents: MarketEvent[]; featuredEvents: MarketEvent[] } {
  const currentEvents = getCurrentEvents(list, now, city, locationId);
  const currentIds = new Set(currentEvents.map((event) => event.id));
  const featuredEvents = getCurrentWeekEvents(list, now, city, locationId).filter(
    (event) => !currentIds.has(event.id),
  );
  return { currentEvents, featuredEvents };
}

function isCurrentEventCandidate(event: MarketEvent, city: string, locationId?: string): boolean {
  return (
    (event.status === 'published' || event.status === 'closed') &&
    (locationId
      ? event.locationId === locationId
      : normalizeCity(event.city) === normalizeCity(city))
  );
}

function normalizeCity(city: string): string {
  return city.trim().toLocaleLowerCase();
}

export function getUpcomingEvents(
  list: MarketEvent[],
  now = new Date(),
  locationId?: string,
): MarketEvent[] {
  return list
    .filter(
      (event) =>
        event.status === 'published' &&
        (!locationId || event.locationId === locationId) &&
        new Date(event.startAt) >= now,
    )
    .sort((left, right) => left.startAt.localeCompare(right.startAt));
}
