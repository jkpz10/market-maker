import test from 'node:test';
import assert from 'node:assert/strict';
import { draftFormFromEvent, validateDraft } from '../src/features/organizer/drafts/draft-form.ts';
import { createDraftRepository } from '../src/features/organizer/drafts/draft-repository.ts';
import {
  getOwnedOrganizerEvent,
  saveOrganizerDraft,
} from '../src/features/organizer/data/organizer-events.ts';
import {
  getOrganizerDashboard,
  getDashboardMetrics,
} from '../src/features/organizer/data/organizer-dashboard.ts';
import { getCurrentEventsData, getFixtureEvents } from '../src/features/events/data/events.ts';

const owner = { id: 'organizer-habi', name: 'Habi' };
const source = getOwnedOrganizerEvent(owner.id, 'weekend-market');
const form = {
  ...draftFormFromEvent({ ...source, fee: '₱3,000 / 3 days', interestTarget: 20 }, true),
  latitude: '8.23',
  longitude: '124.24',
  startDate: '2027-01-20',
  startTime: '10:00',
  endDate: '2027-01-22',
  endTime: '19:00',
  deadlineDate: '2027-01-19',
  deadlineTime: '17:00',
};

test('draft form duplicates settings with independent dates and validates schedule and amounts', () => {
  const duplicate = draftFormFromEvent({ ...source, interestTarget: 20 }, true);
  for (const key of [
    'startDate',
    'startTime',
    'endDate',
    'endTime',
    'deadlineDate',
    'deadlineTime',
  ])
    assert.equal(duplicate[key], '');
  assert.equal(duplicate.interestTarget, '20');
  assert.equal(form.rentalFee, '3000');
  const { fields } = validateDraft(form);
  assert.equal(fields.startAt, '2027-01-20T02:00:00.000Z');
  assert.equal(fields.interestTarget, 20);
  assert.ok(validateDraft({ ...form, endDate: '2027-01-18' }).errors.endDate);
  assert.ok(validateDraft({ ...form, deadlineDate: '2027-01-21' }).errors.deadlineDate);
  assert.ok(validateDraft({ ...form, interestTarget: '0' }).errors.interestTarget);
  assert.ok(validateDraft({ ...form, downpayment: '4000' }).errors.downpayment);
  assert.ok(validateDraft({ ...form, startDate: '2027-02-30' }).errors.startDate);
});

test('saved drafts are owner-scoped and independent with empty dashboard activity', async () => {
  const duplicate = await saveOrganizerDraft(owner, form, source.id, true);
  assert.notEqual(duplicate.id, source.id);
  assert.equal(duplicate.status, 'draft');
  assert.equal(getOwnedOrganizerEvent('organizer-city', duplicate.id), undefined);
  assert.ok(!getFixtureEvents().some((event) => event.id === duplicate.id));
  assert.deepEqual(duplicate.applicationCounts, {
    submitted: 0,
    accepted: 0,
    waitlisted: 0,
    secured: 0,
  });
  const dashboard = await getOrganizerDashboard(owner.id, duplicate.id);
  assert.deepEqual(getDashboardMetrics(dashboard), {
    interested: 0,
    applicants: 0,
    accepted: 0,
    remaining: duplicate.capacity,
  });
  assert.deepEqual(dashboard.unreadUpdates, []);
  const edited = await saveOrganizerDraft(owner, { ...form, title: 'Edited draft' }, duplicate.id);
  assert.equal(edited.id, duplicate.id);
  assert.equal(getOwnedOrganizerEvent(owner.id, duplicate.id).title, 'Edited draft');
  await assert.rejects(
    saveOrganizerDraft({ id: 'organizer-city', name: 'City' }, form, duplicate.id),
  );
  const published = await saveOrganizerDraft(
    owner,
    { ...form, title: 'Updated market' },
    source.id,
  );
  assert.equal(published.id, source.id);
  assert.equal(published.status, source.status);
  assert.deepEqual(published.applicationCounts, source.applicationCounts);
  assert.equal(
    getCurrentEventsData().find((event) => event.id === source.id).title,
    published.title,
  );
});

test('draft repository awaits persistence, hydrates saved records and rejects malformed records', async () => {
  let persisted = null;
  const storage = {
    getItem: async () => persisted,
    setItem: async (_key, value) => {
      persisted = value;
    },
  };
  const repository = createDraftRepository(storage);
  await repository.hydrate();
  const draft = { ...source, status: 'draft', id: 'saved-draft' };
  await repository.save(owner.id, draft);
  const reopened = createDraftRepository(storage);
  await reopened.hydrate();
  assert.deepEqual(reopened.getSnapshot().records, [{ organizerId: owner.id, event: draft }]);
  persisted = JSON.stringify([
    { organizerId: owner.id, event: { id: 'broken', title: 'Broken', status: 'draft' } },
  ]);
  await reopened.hydrate();
  assert.equal(reopened.getSnapshot().status, 'error');
  assert.deepEqual(reopened.getSnapshot().records, [{ organizerId: owner.id, event: draft }]);
});
