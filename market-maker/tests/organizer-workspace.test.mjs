import test from 'node:test';
import assert from 'node:assert/strict';
import { getFixtureEvents } from '../src/features/events/data/events.ts';
import {
  getOwnedOrganizerEvent,
  getOwnedOrganizerEvents,
} from '../src/features/organizer/data/organizer-events.ts';
import { getOrganizerUpdates } from '../src/features/organizer/data/organizer-updates.ts';
import {
  createSessionStore,
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  selectSavedIds,
  selectSelectedOrganizerEvent,
} from '../src/features/session/stores/createSessionStore.ts';

test('organizer workspace requires an eligible signed-in account', () => {
  const store = createSessionStore();
  store.getState().setWorkspace('organizer');
  assert.equal(store.getState().workspace, 'guest');

  for (const accountId of ['personal', 'dual-role']) {
    store.getState().signIn(accountId);
    store.getState().setWorkspace('organizer');
    store.getState().selectOrganizerEvent('weekend-market');
    assert.equal(selectIsOrganizerWorkspace(store.getState()), false);
    assert.equal(selectCurrentOrganizer(store.getState()), undefined);
    assert.equal(selectSelectedOrganizerEvent(store.getState()), undefined);
  }

  store.getState().signIn('organizer');
  assert.equal(selectIsOrganizerWorkspace(store.getState()), true);
  assert.equal(selectCurrentOrganizer(store.getState()).id, 'organizer-habi');
  assert.equal(selectSelectedOrganizerEvent(store.getState()).id, 'weekend-market');
});

test('owned event identity and date distinguish repeated and overlapping events', () => {
  const owner = 'organizer-habi';
  const events = getOwnedOrganizerEvents(owner);
  assert.equal(new Set(events.map((event) => event.id)).size, events.length);
  const friday = getOwnedOrganizerEvent(owner, 'weekend-market');
  const repeat = getOwnedOrganizerEvent(owner, 'weekend-market-repeat');
  const sunday = getOwnedOrganizerEvent(owner, 'sunday-social');
  const overlap = getOwnedOrganizerEvent(owner, 'weekend-market-overlap');
  assert.equal(friday.title, repeat.title);
  assert.notEqual(friday.startAt, repeat.startAt);
  assert.equal(sunday.startAt, overlap.startAt);
  assert.notEqual(sunday.id, overlap.id);
  assert.equal(getOwnedOrganizerEvent(owner, 'current-market'), undefined);
  assert.equal(getOwnedOrganizerEvent('organizer-city', 'weekend-market'), undefined);
  assert.deepEqual(getOwnedOrganizerEvents('__proto__'), []);
  const publicEvents = getFixtureEvents();
  assert.equal(
    publicEvents.some((event) => event.id === repeat.id || event.id === overlap.id),
    false,
  );
  assert.deepEqual(
    friday.applicationCounts,
    publicEvents.find((event) => event.id === friday.id).applicationCounts,
  );
});

test('selection rejects foreign and unknown events and resets on leaving the workspace', () => {
  const store = createSessionStore();
  store.getState().signIn('organizer');
  store.getState().selectOrganizerEvent('weekend-market-repeat');
  for (const invalidId of ['current-market', 'missing', '__proto__']) {
    store.getState().selectOrganizerEvent(invalidId);
    assert.equal(selectSelectedOrganizerEvent(store.getState()).id, 'weekend-market-repeat');
  }
  store.getState().setWorkspace('attendee');
  assert.equal(store.getState().selectedOrganizerEventId, null);
  store.getState().selectOrganizerEvent('sunday-social');
  assert.equal(store.getState().selectedOrganizerEventId, null);
  store.getState().setWorkspace('organizer');
  assert.equal(selectSelectedOrganizerEvent(store.getState()).id, 'weekend-market');
  store.getState().signOut();
  assert.equal(store.getState().selectedOrganizerEventId, null);
  store.getState().signIn('organizer');
  store.getState().deleteMockAccount();
  assert.equal(store.getState().selectedOrganizerEventId, null);
});

test('updates are event scoped and private to their owner', () => {
  const friday = getOrganizerUpdates('organizer-habi', 'weekend-market');
  const sunday = getOrganizerUpdates('organizer-habi', 'sunday-social');
  assert.equal(friday.length, 2);
  assert.equal(sunday.length, 1);
  assert.equal(
    friday.some((update) => sunday.some((other) => other.id === update.id)),
    false,
  );
  assert.deepEqual(getOrganizerUpdates('organizer-habi', 'weekend-market-repeat'), []);
  assert.deepEqual(getOrganizerUpdates('organizer-city', 'weekend-market'), []);
  assert.deepEqual(getOrganizerUpdates('organizer-habi', 'current-market'), []);
});

test('mock hydration revalidates organizer eligibility and never restores a stale selection', () => {
  function restore(state) {
    return createSessionStore({
      getItem: () => JSON.stringify({ state, version: 0 }),
      setItem: () => undefined,
      removeItem: () => undefined,
    });
  }
  const eligible = restore({
    accountId: 'organizer',
    workspace: 'organizer',
    selectedOrganizerEventId: 'current-market',
  });
  assert.equal(selectSelectedOrganizerEvent(eligible.getState()).id, 'weekend-market');
  const ineligible = restore({ accountId: 'personal', workspace: 'organizer' });
  assert.equal(ineligible.getState().workspace, 'attendee');
  assert.equal(selectSelectedOrganizerEvent(ineligible.getState()), undefined);
});

test('guest save and apply continue through the attendee path for an organizer account', () => {
  const store = createSessionStore();
  store.getState().setPendingAction({ type: 'save', eventId: 'weekend-market' });
  assert.deepEqual(store.getState().signIn('organizer'), {
    type: 'save',
    eventId: 'weekend-market',
  });
  assert.equal(store.getState().workspace, 'attendee');
  assert.deepEqual(selectSavedIds(store.getState()), ['weekend-market']);
  store.getState().signOut();
  store.getState().setPendingAction({ type: 'apply', eventId: 'sunday-social' });
  assert.deepEqual(store.getState().signIn('organizer'), {
    type: 'apply',
    eventId: 'sunday-social',
  });
  assert.equal(store.getState().workspace, 'attendee');
  assert.equal(store.getState().pendingAction, null);
});
