import { tz } from '@date-fns/tz';
import { addDays, addHours, getISODay, set, startOfWeek } from 'date-fns';
import { draftRepository } from '../../organizer/drafts/draft-repository.ts';
import type { EventFilter, EventIntakeStatus, MarketEvent } from '../types';

export const eventCategories: EventFilter[] = ['All', 'Food', 'Drinks', 'Non-food'];
export const DEFAULT_DISCOVERY_LOCATION = {
  city: 'Cagayan de Oro',
  cityId: 'geonames:1721080',
  timeZone: 'Asia/Manila',
} as const;

const fixtureAnchor = new Date();

type FixtureFields = Pick<MarketEvent, 'id' | 'title' | 'place' | 'fee' | 'categories' | 'accent'> &
  Partial<MarketEvent>;

const futureFixtures: FixtureFields[] = [
  {
    id: 'weekend-market',
    title: 'Friday Makers Night',
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Drinks', 'Non-food'],
    accent: '#E7DFFF',
    applicationCounts: { submitted: 12, accepted: 8, waitlisted: 2, secured: 5 },
  },
  {
    id: 'sunday-social',
    title: 'Sunday Coffee Fair',
    place: 'The Loop, Limketkai',
    fee: '₱1,200',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE3C6',
  },
  {
    id: 'night-market',
    title: 'Night Market Sessions',
    place: 'Gast Park, Uptown',
    fee: '₱1,000',
    categories: ['Food', 'Drinks'],
    accent: '#DCE5FF',
  },
  {
    id: 'makers-on-the-green',
    title: 'Makers on the Green',
    place: 'Centrio Ayala Mall',
    fee: '₱900',
    categories: ['Non-food'],
    accent: '#D7F3D8',
  },
  {
    id: 'coffee-and-crafts',
    title: 'Coffee & Crafts Weekend',
    place: 'The Loop, Limketkai',
    fee: '₱1,300',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE7D2',
  },
  {
    id: 'local-bites',
    title: 'Local Bites Market',
    place: 'Divisoria Plaza',
    fee: '₱1,000',
    categories: ['Food'],
    accent: '#FFE0DF',
  },
  {
    id: 'sunset-market',
    title: 'Sunset Market Social',
    place: 'Gast Park, Uptown',
    fee: '₱1,200',
    categories: ['Food', 'Drinks'],
    accent: '#FFE3C6',
  },
];

function atLocalTime(anchor: Date, days: number, hour: number): Date {
  const date = addDays(anchor, days, { in: tz(DEFAULT_DISCOVERY_LOCATION.timeZone) });
  const localTime = set(date, { hours: hour, minutes: 0, seconds: 0, milliseconds: 0 });
  return new Date(localTime.getTime());
}

function makeFixture(fields: FixtureFields, start: Date, end: Date): MarketEvent {
  const counts = fields.applicationCounts ?? {
    submitted: 6,
    accepted: 4,
    waitlisted: 1,
    secured: 3,
  };
  return {
    organizer: 'Habi Collective',
    city: DEFAULT_DISCOVERY_LOCATION.city,
    locationId: DEFAULT_DISCOVERY_LOCATION.cityId,
    timeZone: DEFAULT_DISCOVERY_LOCATION.timeZone,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
    description: 'A local market featuring independent businesses, good food and creative finds.',
    rules: [
      'Arrive before the scheduled opening.',
      'Keep aisles clear and tidy your stall after closing.',
    ],
    applicationDeadline: start.toISOString(),
    capacity: 10,
    applicationCounts: counts,
    tag: 'Applications open',
    status: 'published',
    ...fields,
  };
}

export function getFixtureEvents(now = fixtureAnchor): MarketEvent[] {
  const weekday = getISODay(now, { in: tz(DEFAULT_DISCOVERY_LOCATION.timeZone) }) - 1;
  const friday = atLocalTime(now, Math.max(0, 4 - weekday), 17);
  const sunday = atLocalTime(now, 6 - weekday, 10);
  const firstStart = friday > now ? friday : addHours(now, 1);
  const secondStart = sunday > firstStart ? sunday : addHours(firstStart, 1);
  const starts = [
    firstStart,
    secondStart,
    ...Array.from({ length: 5 }, (_, index) => atLocalTime(now, 7 - weekday + index, 12)),
  ];

  const lunchStart = atLocalTime(now, 0, 10);
  const lunchEnd = atLocalTime(now, 0, 14);
  const lunchIsActive = lunchStart <= now && now < lunchEnd;

  return [
    makeFixture(
      {
        id: 'current-market',
        title: 'Carmen Lunch Market',
        organizer: 'City Market Co.',
        place: 'Carmen Public Market',
        fee: '₱1,500',
        categories: ['Food', 'Drinks'],
        accent: '#E7DFFF',
        tag: 'Happening now',
      },
      lunchIsActive ? lunchStart : addHours(now, -0.5),
      lunchIsActive ? lunchEnd : addHours(now, 1.5),
    ),
    makeFixture(
      {
        id: 'current-multi-day-market',
        title: 'Riverfront Bazaar',
        organizer: 'Local Loop Events',
        place: 'Gast Park, Uptown',
        fee: '₱900',
        categories: ['Non-food', 'Drinks'],
        accent: '#D7F3D8',
        tag: 'Happening now',
      },
      atLocalTime(now, -1, 10),
      atLocalTime(now, 2, 18),
    ),
    ...futureFixtures.map((fields, index) =>
      makeFixture(fields, starts[index], addHours(starts[index], 4)),
    ),
    makeFixture(
      {
        ...futureFixtures[0],
        id: 'closed-market',
        title: 'Previous Market',
        status: 'closed',
        tag: 'Completed',
      },
      atLocalTime(now, -4, 12),
      atLocalTime(now, -4, 17),
    ),
    makeFixture(
      {
        ...futureFixtures[0],
        id: 'expired-market',
        title: 'Expired fixture',
      },
      atLocalTime(now, -3, 12),
      atLocalTime(now, -3, 17),
    ),
    makeFixture(
      {
        ...futureFixtures[1],
        id: 'cancelled-market',
        title: 'Cancelled fixture',
        status: 'cancelled',
      },
      firstStart,
      addHours(firstStart, 2),
    ),
    makeFixture(
      { ...futureFixtures[1], id: 'draft-market', title: 'Draft fixture', status: 'draft' },
      firstStart,
      addHours(firstStart, 2),
    ),
    makeFixture(
      {
        ...futureFixtures[2],
        id: 'iligan-market',
        title: 'Iligan Weekend Market',
        organizer: 'Iligan Local Makers',
        city: 'Iligan',
        locationId: 'geonames:1706288',
        place: 'Iligan City Plaza',
      },
      firstStart,
      addHours(firstStart, 4),
    ),
  ];
}

export function findPublicEvent(
  list: MarketEvent[],
  id: string,
  now = new Date(),
): MarketEvent | undefined {
  return list.find(
    (event) =>
      event.id === id &&
      event.publicationMode !== 'interest' &&
      (event.status === 'published' || event.status === 'closed') &&
      Date.parse(event.endAt) > now.getTime(),
  );
}

export function getCurrentEventsData(): MarketEvent[] {
  const { records } = draftRepository.getSnapshot();
  const fixtures = getFixtureEvents();
  const edited = new Map(records.map(({ event }) => [event.id, event]));
  return [
    ...fixtures.map((fixture) => edited.get(fixture.id) ?? fixture),
    ...records.map(({ event }) => event).filter((event) => !fixtures.some((fixture) => fixture.id === event.id)),
  ].filter((event) => event.status !== 'draft' && event.publicationMode !== 'interest');
}

export function getPublicEvent(id: string): MarketEvent | undefined {
  return findPublicEvent(getCurrentEventsData(), id);
}

export function getEventIntakeStatus(event: MarketEvent, now = new Date()): EventIntakeStatus {
  const cutoff = Math.min(Date.parse(event.startAt), Date.parse(event.applicationDeadline));
  if (event.publicationMode === 'interest' || event.status !== 'published' || !Number.isFinite(cutoff) || now.getTime() >= cutoff) {
    return 'closed';
  }
  return event.applicationCounts.secured >= event.capacity ? 'waitlist' : 'open';
}

// A one-shot failure allows deterministic retry testing of the local repository.
let nextLoadFails = false;

export function failNextEventLoad(): void {
  nextLoadFails = true;
}

async function loadFixtures(): Promise<MarketEvent[]> {
  if (nextLoadFails) {
    nextLoadFails = false;
    throw new Error('Unable to load mock events.');
  }
  return getCurrentEventsData();
}

export async function listPublishedEvents(): Promise<MarketEvent[]> {
  return (await loadFixtures()).filter((event) => event.status === 'published' && event.publicationMode !== 'interest');
}

export async function listDiscoverableEvents(): Promise<MarketEvent[]> {
  return (await loadFixtures()).filter(
    (event) => (event.status === 'published' || event.status === 'closed') && event.publicationMode !== 'interest',
  );
}

export function filterEvents(
  list: MarketEvent[],
  search: string,
  category: EventFilter,
): MarketEvent[] {
  const term = search.trim().toLocaleLowerCase();
  return list.filter((event) => {
    const categoryMatch = category === 'All' || event.categories.includes(category);
    const searchMatch =
      !term ||
      `${event.title} ${event.organizer} ${event.place} ${event.venueAddress ?? ''} ${event.city}`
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
  return list.filter((event) => {
    const start = startOfWeek(now, { in: tz(event.timeZone), weekStartsOn: 1 });
    const end = addDays(start, 7);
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
        new Date(event.startAt) > now,
    )
    .sort((left, right) => left.startAt.localeCompare(right.startAt));
}
