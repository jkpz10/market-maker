import assert from 'node:assert/strict';
import test from 'node:test';
import { formatEventDateRange } from '../src/features/events/utils/dateRange.ts';
import { eventMatchesDateRange } from '../src/features/search/services/dateRange.ts';
import {
  DEFAULT_DISCOVERY_LOCATION,
  failNextEventLoad,
  filterEvents,
  findPublicEvent,
  getDiscoverSections,
  getEventIntakeStatus,
  getFixtureEvents,
  getUpcomingEvents,
  listDiscoverableEvents,
  listPublishedEvents,
} from '../src/features/events/data/events.ts';

const wednesday = new Date('2026-06-17T04:00:00.000Z');
const { city, cityId } = DEFAULT_DISCOVERY_LOCATION;
const events = getFixtureEvents(wednesday);

test('Wednesday noon fixtures contain two active, two featured and seven distinct upcoming markets', () => {
  const sections = getDiscoverSections(events, wednesday, city, cityId);
  assert.deepEqual(
    sections.currentEvents.map(({ id }) => id),
    ['current-market', 'current-multi-day-market'],
  );
  assert.deepEqual(
    sections.featuredEvents.map(({ id }) => id),
    ['weekend-market', 'sunday-social'],
  );
  const upcoming = getUpcomingEvents(events, wednesday, cityId);
  assert.equal(upcoming.length, 7);
  assert.equal(new Set(upcoming.map(({ id }) => id)).size, 7);
  assert.equal(upcoming.slice(0, 3).length, 3);
  const search = filterEvents(upcoming, 'Habi Collective', 'All');
  assert.equal(search.length, 7);
  assert.equal(search.slice(0, 6).length, 6);
  assert.equal(search.slice(6).length, 1);
});

test('lunch market disappears at its actual 2 pm Manila cutoff', () => {
  const lunchMarket = events.find(({ id }) => id === 'current-market');
  assert.equal(lunchMarket.startAt, '2026-06-17T02:00:00.000Z');
  assert.equal(lunchMarket.endAt, '2026-06-17T06:00:00.000Z');
  const sections = getDiscoverSections(events, new Date(lunchMarket.endAt), city, cityId);
  assert.deepEqual(
    sections.currentEvents.map(({ id }) => id),
    ['current-multi-day-market'],
  );
});

test('public event lookup excludes hidden and expired events and exposes only aggregate information', () => {
  for (const id of [
    'draft-market',
    'cancelled-market',
    'expired-market',
    'closed-market',
    'unknown',
  ]) {
    assert.equal(findPublicEvent(events, id, wednesday), undefined);
  }
  const current = findPublicEvent(events, 'current-market', wednesday);
  assert.equal(current.title, 'Carmen Lunch Market');
  assert.equal(getEventIntakeStatus(current, wednesday), 'closed');
  assert.deepEqual(Object.keys(current.applicationCounts).sort(), [
    'accepted',
    'secured',
    'submitted',
    'waitlisted',
  ]);
  assert.ok(current.description);
  assert.ok(current.rules.length);
});

test('merchant intake closes at earliest start or deadline and full markets waitlist', () => {
  const future = findPublicEvent(events, 'weekend-market', wednesday);
  assert.equal(getEventIntakeStatus(future, wednesday), 'open');
  assert.equal(
    getEventIntakeStatus(
      { ...future, applicationCounts: { ...future.applicationCounts, secured: future.capacity } },
      wednesday,
    ),
    'waitlist',
  );
  assert.equal(
    getEventIntakeStatus({ ...future, applicationDeadline: wednesday.toISOString() }, wednesday),
    'closed',
  );
  assert.equal(getEventIntakeStatus(future, new Date(future.startAt)), 'closed');
});

test('the same fixtures match a selected different city or an empty city', () => {
  assert.deepEqual(
    getUpcomingEvents(events, wednesday, 'geonames:1706288').map(({ id }) => id),
    ['iligan-market'],
  );
  assert.deepEqual(getUpcomingEvents(events, wednesday, 'other-city'), []);
});

test('mock repository can fail once and subsequent retries recover', async () => {
  failNextEventLoad();
  await assert.rejects(listDiscoverableEvents(), /Unable to load mock events/);
  assert.ok((await listDiscoverableEvents()).length > 0);

  failNextEventLoad();
  await assert.rejects(listPublishedEvents(), /Unable to load mock events/);
  assert.ok((await listPublishedEvents()).every(({ status }) => status === 'published'));
});

test('four-day markets show their full schedule, overlap the final day and end at the actual cutoff', () => {
  const market = events.find(({ id }) => id === 'current-multi-day-market');
  assert.equal(formatEventDateRange(market), 'Jun 16–Jun 19');
  const finalDay = new Date('2026-06-19T04:00:00.000Z');
  const range = { startDate: '2026-06-19', endDate: '2026-06-19' };
  assert.ok(getDiscoverSections([market], finalDay, city, cityId).currentEvents.includes(market));
  assert.equal(
    eventMatchesDateRange(market.startAt, market.endAt, range, market.timeZone, finalDay),
    true,
  );
  assert.equal(getEventIntakeStatus(market, finalDay), 'closed');
  const end = new Date(market.endAt);
  assert.equal(getDiscoverSections([market], end, city, cityId).currentEvents.length, 0);
  assert.equal(
    eventMatchesDateRange(market.startAt, market.endAt, range, market.timeZone, end),
    false,
  );
});

test('card date ranges respect the event timezone and include years when they differ', () => {
  assert.equal(
    formatEventDateRange({
      startAt: '2026-12-31T16:00:00Z',
      endAt: '2027-01-01T05:00:00Z',
      timeZone: 'Asia/Manila',
    }),
    'Jan 1',
  );
  assert.equal(
    formatEventDateRange({
      startAt: '2026-12-31T08:00:00Z',
      endAt: '2027-01-03T08:00:00Z',
      timeZone: 'Asia/Manila',
    }),
    'Dec 31, 2026–Jan 3, 2027',
  );
});
