import { addDays } from 'date-fns';
import { getFixtureEvents } from '../../events/data/events.ts';
import type { MarketEvent } from '../../events/types';
import { draftRepository } from '../drafts/draft-repository.ts';
import { validateDraft, type DraftForm } from '../drafts/draft-form.ts';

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
  const owned = ids.flatMap((id) => {
    const event = events.find((entry) => entry.id === id);
    return event ? [event] : [];
  });
  const drafts = draftRepository
    .getSnapshot()
    .records.filter((record) => record.organizerId === organizerId)
    .map((record) => record.event);
  return [...owned.filter((event) => !drafts.some((draft) => draft.id === event.id)), ...drafts];
}

export function getOwnedOrganizerEvent(
  organizerId: string,
  eventId: string,
): MarketEvent | undefined {
  return getOwnedOrganizerEvents(organizerId).find((event) => event.id === eventId);
}

export async function saveOrganizerDraft(
  organizer: { id: string; name: string },
  form: DraftForm,
  sourceId?: string,
  duplicate = false,
): Promise<MarketEvent> {
  const source = sourceId ? getOwnedOrganizerEvent(organizer.id, sourceId) : undefined;
  if ((sourceId && !source) || (duplicate && !source)) {
    throw new Error('This event is unavailable.');
  }
  const existing = duplicate ? undefined : source;
  const validation = validateDraft(form, !!existing && !existing.venuePin);
  if (!validation.fields) throw new Error('Correct the event fields before saving.');
  let id = source && !duplicate ? source.id : '';
  if (!id) {
    do {
      id = 'draft-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    } while (
      events.some((event) => event.id === id) ||
      draftRepository.getSnapshot().records.some((record) => record.event.id === id)
    );
  }
  const event: MarketEvent = {
    ...validation.fields,
    id,
    organizer: existing?.organizer ?? organizer.name,
    accent: source?.accent ?? '#E7DFFF',
    tag: existing?.tag ?? 'Draft',
    status: existing?.status ?? 'draft',
    applicationCounts: existing?.applicationCounts ?? { ...emptyCounts },
  };
  await draftRepository.save(organizer.id, event);
  return event;
}
