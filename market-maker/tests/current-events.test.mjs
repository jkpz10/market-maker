import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getCurrentEvents,
  getDiscoverSections,
  getFixtureEvents,
  getNextCurrentEventBoundary,
} from '../src/features/events/data/events.ts';

const now = new Date('2026-06-18T12:00:00.000Z');
const template = getFixtureEvents(now)[0];

function makeEvent(overrides = {}) {
  return {
    ...template,
    id: 'test-event',
    status: 'published',
    city: 'Cagayan de Oro',
    startAt: new Date(now.getTime() - 30 * 60_000).toISOString(),
    endAt: new Date(now.getTime() + 30 * 60_000).toISOString(),
    ...overrides,
  };
}

test('includes the exact start and excludes the exact end', () => {
  const event = makeEvent({
    startAt: now.toISOString(),
    endAt: new Date(now.getTime() + 1).toISOString(),
  });

  assert.deepEqual(getCurrentEvents([event], now, event.city), [event]);
  assert.deepEqual(getCurrentEvents([event], new Date(event.endAt), event.city), []);
});

test('excludes upcoming, expired, hidden lifecycle states, and other locations', () => {
  const upcoming = makeEvent({ startAt: new Date(now.getTime() + 1).toISOString() });
  const expired = makeEvent({ endAt: new Date(now.getTime() - 1).toISOString() });

  assert.deepEqual(getCurrentEvents([upcoming, expired], now, 'Cagayan de Oro'), []);
  for (const status of ['draft', 'cancelled', 'completed']) {
    assert.deepEqual(getCurrentEvents([makeEvent({ status })], now, 'Cagayan de Oro'), []);
  }
  assert.deepEqual(
    getCurrentEvents([makeEvent({ city: 'Iligan City' })], now, 'Cagayan de Oro'),
    [],
  );
});

test('includes application-closed and multi-day events, sorting by soonest end', () => {
  const endsFirst = makeEvent({
    id: 'ends-first',
    status: 'closed',
    endAt: new Date(now.getTime() + 10).toISOString(),
  });
  const multiDay = makeEvent({
    id: 'multi-day',
    startAt: new Date(now.getTime() - 2 * 24 * 60 * 60_000).toISOString(),
    endAt: new Date(now.getTime() + 24 * 60 * 60_000).toISOString(),
  });

  assert.deepEqual(
    getCurrentEvents([multiDay, endsFirst], now, 'Cagayan de Oro').map((event) => event.id),
    ['ends-first', 'multi-day'],
  );
});

test('returns the next start/end boundary and removes current IDs from Featured', () => {
  const active = makeEvent({ endAt: new Date(now.getTime() + 2 * 60 * 60_000).toISOString() });
  const upcoming = makeEvent({
    id: 'upcoming',
    startAt: new Date(now.getTime() + 60 * 60_000).toISOString(),
    endAt: new Date(now.getTime() + 3 * 60 * 60_000).toISOString(),
  });
  const fixtures = getFixtureEvents(now);
  const sections = getDiscoverSections([active, upcoming, ...fixtures], now, 'Cagayan de Oro');

  assert.equal(
    getNextCurrentEventBoundary([active, upcoming], now, 'Cagayan de Oro'),
    Date.parse(upcoming.startAt),
  );
  assert.ok(sections.currentEvents.some((event) => event.id === active.id));
  assert.equal(
    sections.featuredEvents.some((event) =>
      sections.currentEvents.some((current) => current.id === event.id),
    ),
    false,
  );
});

test('filters Discover sections by stable selected city ID', () => {
  const cdo = makeEvent({ id: 'cdo', locationId: 'geonames:1721080' });
  const iligan = makeEvent({ id: 'iligan', city: 'Cagayan de Oro', locationId: 'geonames:iligan' });

  assert.deepEqual(getCurrentEvents([cdo, iligan], now, 'Cagayan de Oro', 'geonames:1721080'), [
    cdo,
  ]);
});
