import test from 'node:test';
import assert from 'node:assert/strict';
import { getOwnedOrganizerEvent } from '../src/features/organizer/data/organizer-events.ts';
import {
  getDashboardMetrics,
  getDashboardRoster,
  getOrganizerDashboard,
} from '../src/features/organizer/data/organizer-dashboard.ts';
import { startDashboardRequest } from '../src/features/organizer/data/dashboard-request.ts';

const owner = 'organizer-habi';
const fridayId = 'weekend-market';
const sundayId = 'sunday-social';
const repeatId = 'weekend-market-repeat';
const emptyId = 'weekend-market-overlap';

test('dashboard preserves public fixture counts and independent weekends', async () => {
  const [friday, sunday, repeat] = await Promise.all(
    [fridayId, sundayId, repeatId].map((id) => getOrganizerDashboard(owner, id)),
  );
  assert.deepEqual(getDashboardMetrics(friday), {
    interested: 17,
    applicants: 12,
    accepted: 8,
    remaining: 4,
  });
  assert.deepEqual(getDashboardMetrics(sunday), {
    interested: 6,
    applicants: 6,
    accepted: 4,
    remaining: 7,
  });
  assert.deepEqual(getDashboardMetrics(repeat), {
    interested: 3,
    applicants: 2,
    accepted: 1,
    remaining: 9,
  });
  for (const snapshot of [friday, sunday, repeat]) {
    const event = getOwnedOrganizerEvent(owner, snapshot.eventId);
    assert.equal(snapshot.applicants.length, event.applicationCounts.submitted);
    assert.equal(getDashboardMetrics(snapshot).accepted, event.applicationCounts.accepted);
    assert.equal(
      snapshot.applicants.filter((row) => row.review === 'waitlisted').length,
      event.applicationCounts.waitlisted,
    );
    assert.equal(
      snapshot.applicants.filter((row) => row.reservation === 'secured').length,
      event.applicationCounts.secured,
    );
  }
  const river = (snapshot) =>
    snapshot.applicants.find((row) => row.businessId === 'business-river-coffee');
  assert.equal(river(friday).review, 'requested');
  assert.equal(river(sunday).review, 'accepted');
  assert.equal(river(repeat).reservation, 'secured');
});

test('roster filters return event-specific names including overlapping tasks', async () => {
  const [friday, sunday] = await Promise.all([
    getOrganizerDashboard(owner, fridayId),
    getOrganizerDashboard(owner, sundayId),
  ]);
  const names = (snapshot, filter) => getDashboardRoster(snapshot, filter).map((row) => row.name);
  assert.deepEqual(names(friday, 'pending'), ['River Coffee Cart', 'Paper Studio']);
  assert.deepEqual(names(friday, 'permits'), ['River Coffee Cart', 'Mango & Co.']);
  assert.deepEqual(names(friday, 'balances'), ['Bean Stories', 'Noodle Cart']);
  assert.deepEqual(names(friday, 'stalls'), ['Mango & Co.', 'The Loom']);
  assert.deepEqual(names(friday, 'updates'), ['New application', 'Payment awaiting review']);
  assert.deepEqual(names(sunday, 'pending'), ['Steep & Sip']);
  assert.deepEqual(names(sunday, 'permits'), ['Clay House']);
  assert.deepEqual(names(sunday, 'balances'), []);
  assert.deepEqual(names(sunday, 'stalls'), ['Bean Stories']);
  assert.deepEqual(names(sunday, 'updates'), ['New application']);
});

test('remaining capacity counts reservations once and interest uniquely', async () => {
  const snapshot = await getOrganizerDashboard(owner, fridayId);
  snapshot.interestedBusinessIds.push(snapshot.interestedBusinessIds[0]);
  assert.equal(getDashboardMetrics(snapshot).interested, 17);
  assert.equal(getDashboardMetrics({ ...snapshot, capacity: 1 }).remaining, 0);
  assert.equal(getDashboardMetrics(snapshot).remaining, 4);
});

test('empty owned events and unauthorized events are scoped correctly', async () => {
  const empty = await getOrganizerDashboard(owner, emptyId);
  assert.deepEqual(getDashboardMetrics(empty), {
    interested: 0,
    applicants: 0,
    accepted: 0,
    remaining: 10,
  });
  for (const filter of ['pending', 'permits', 'balances', 'stalls', 'updates']) {
    assert.deepEqual(getDashboardRoster(empty, filter), []);
  }
  await assert.rejects(getOrganizerDashboard(owner, 'current-market'));
  await assert.rejects(getOrganizerDashboard('organizer-city', fridayId));
  await assert.rejects(getOrganizerDashboard(owner, '__proto__'));
});

test('late success and error cannot replace current event, and retry can succeed', async () => {
  const requests = [];
  const fakeFetch = (organizerId, eventId) =>
    new Promise((resolve, reject) => requests.push({ organizerId, eventId, resolve, reject }));
  const states = [];
  const publish = (state) => states.push(state);
  const endFriday = startDashboardRequest(owner, fridayId, publish, fakeFetch);
  endFriday();
  const endSunday = startDashboardRequest(owner, sundayId, publish, fakeFetch);
  requests[0].resolve({ organizerId: owner, eventId: fridayId });
  requests[1].reject(new Error('offline'));
  await Promise.resolve();
  assert.deepEqual(states, [{ status: 'loading' }, { status: 'loading' }, { status: 'error' }]);
  endSunday();
  const endRetry = startDashboardRequest(owner, sundayId, publish, fakeFetch);
  const endOld = startDashboardRequest(
    owner,
    fridayId,
    (state) => assert.equal(state.status, 'loading'),
    fakeFetch,
  );
  endOld();
  requests[2].resolve({ organizerId: owner, eventId: sundayId });
  requests[3].reject(new Error('late error'));
  await Promise.resolve();
  assert.equal(states.at(-1).snapshot.eventId, sundayId);
  endRetry();
});
