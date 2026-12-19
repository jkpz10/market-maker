import type { EventCategory, EventFilter, MarketEvent } from '../types';

type FixtureEvent = Omit<MarketEvent, 'startAt' | 'endAt'> & {
  startDayOffset: number;
  durationDays: number;
};

export const eventCategories: EventFilter[] = ['All', 'Food', 'Drinks', 'Non-food'];

const fixtureEvents: FixtureEvent[] = [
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

export function getFixtureEvents(now = new Date()): MarketEvent[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const daysRemainingInWeek = 6 - ((today.getDay() + 6) % 7);
  return fixtureEvents.map(({ startDayOffset, durationDays, ...event }) => {
    const isTodayFeaturedFixture = event.id === 'weekend-market' || event.id === 'sunday-social';
    const effectiveOffset = isTodayFeaturedFixture
      ? 0
      : event.id === 'night-market'
        ? Math.min(2, daysRemainingInWeek)
        : startDayOffset;
    const startTime = isTodayFeaturedFixture
      ? new Date(now.getTime() + (event.id === 'weekend-market' ? 60 : 120) * 60_000)
      : addDays(today, effectiveOffset);
    const durationEnd = addDays(startTime, durationDays - 1);
    if (isTodayFeaturedFixture && durationDays === 1) {
      durationEnd.setHours(durationEnd.getHours() + 3);
    }
    const startAt = isTodayFeaturedFixture
      ? startTime.toISOString()
      : toIsoAtLocalTime(startTime, 12);
    const endAt = isTodayFeaturedFixture
      ? durationEnd.toISOString()
      : toIsoAtLocalTime(durationEnd, 12);
    return {
      ...event,
      startAt,
      endAt,
    };
  });
}

export async function listPublishedEvents(): Promise<MarketEvent[]> {
  return getFixtureEvents().filter((event) => event.status === 'published');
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
      `${event.title} ${event.organizer} ${event.place}`.toLocaleLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });
}

export function getCurrentWeekEvents(list: MarketEvent[], now = new Date()): MarketEvent[] {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const weekday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - weekday);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return list.filter((event) => {
    const startAt = new Date(event.startAt);
    return event.status === 'published' && startAt >= start && startAt < end;
  });
}

export function getUpcomingEvents(list: MarketEvent[], now = new Date()): MarketEvent[] {
  return list
    .filter((event) => event.status === 'published' && new Date(event.startAt) >= now)
    .sort((left, right) => left.startAt.localeCompare(right.startAt));
}
