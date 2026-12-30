import { addDays } from 'date-fns';
import { getFixtureEvents } from '../../events/data/events.ts';
import type { MarketEvent } from '../../events/types';

const ownedEventIdsByOrganizer = new Map<string, readonly string[]>([
  [
    'organizer-habi',
    ['weekend-market', 'sunday-social', 'weekend-market-repeat', 'weekend-market-overlap'],
  ],
  ['organizer-city', ['current-market']],
]);

const publicFixtures = getFixtureEvents();
const friday = publicFixtures.find((event) => event.id === 'weekend-market');
const sunday = publicFixtures.find((event) => event.id === 'sunday-social');
const emptyCounts = { submitted: 0, accepted: 0, waitlisted: 0, secured: 0 };

const privateFixtures: MarketEvent[] = [];
if (friday) {
  privateFixtures.push({
    ...friday,
    id: 'weekend-market-repeat',
    startAt: addDays(friday.startAt, 7).toISOString(),
    endAt: addDays(friday.endAt, 7).toISOString(),
    applicationDeadline: addDays(friday.applicationDeadline, 7).toISOString(),
    status: 'draft',
    tag: 'Draft',
    applicationCounts: { submitted: 2, accepted: 1, waitlisted: 0, secured: 1 },
  });
}
if (sunday) {
  privateFixtures.push({
    ...sunday,
    id: 'weekend-market-overlap',
    title: 'Local Makers Pop-up',
    place: 'Gast Park, Uptown',
    status: 'draft',
    tag: 'Draft',
    applicationCounts: emptyCounts,
  });
}

const events = [...publicFixtures, ...privateFixtures];

export function getOwnedOrganizerEvents(organizerId: string): MarketEvent[] {
  const ids = ownedEventIdsByOrganizer.get(organizerId) ?? [];
  return ids.flatMap((id) => {
    const event = events.find((entry) => entry.id === id);
    return event ? [event] : [];
  });
}

export function getOwnedOrganizerEvent(
  organizerId: string,
  eventId: string,
): MarketEvent | undefined {
  return getOwnedOrganizerEvents(organizerId).find((event) => event.id === eventId);
}
