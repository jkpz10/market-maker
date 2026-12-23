import assert from 'node:assert/strict';
import test from 'node:test';
import { getEventIntakeStatus, getFixtureEvents } from '../src/features/events/data/events.ts';
import {
  createSessionStore,
  selectCurrentBusiness,
  selectSavedIds,
} from '../src/features/session/stores/createSessionStore.ts';
import {
  findMerchantApplication,
  getMerchantEventAction,
  listMerchantApplications,
} from '../src/features/merchant/services/applications.ts';

const merchant = {
  accountId: 'dual-role',
  workspace: 'merchant',
  businessId: 'business-river-coffee',
};
const guest = { accountId: null, workspace: 'guest', businessId: null };
const attendee = { ...merchant, workspace: 'attendee' };
const otherMerchant = { ...merchant, accountId: 'personal', businessId: 'business-personal' };
const applicationId = 'application-friday-river-coffee';

test('only the owning account and its active merchant workspace can see applications', () => {
  assert.equal(listMerchantApplications(merchant).length, 1);
  assert.equal(findMerchantApplication(merchant, applicationId)?.status, 'Requested');
  for (const identity of [
    guest,
    attendee,
    otherMerchant,
    { ...merchant, businessId: 'other' },
    {
      ...merchant,
      accountId: 'personal',
    },
  ]) {
    assert.deepEqual(listMerchantApplications(identity), []);
    assert.equal(findMerchantApplication(identity, applicationId), undefined);
  }
  assert.equal(findMerchantApplication(merchant, 'invalid'), undefined);
});

test('Friday opens the seeded application and Sunday only offers a preview', () => {
  assert.deepEqual(getMerchantEventAction(merchant, 'weekend-market', 'open'), {
    type: 'view',
    applicationId,
  });
  assert.deepEqual(getMerchantEventAction(merchant, 'weekend-market', 'closed'), {
    type: 'view',
    applicationId,
  });
  assert.deepEqual(getMerchantEventAction(merchant, 'sunday-social', 'open'), {
    type: 'preview',
    waitlist: false,
  });
  assert.deepEqual(getMerchantEventAction(merchant, 'sunday-social', 'waitlist'), {
    type: 'preview',
    waitlist: true,
  });
  assert.equal(listMerchantApplications(merchant).length, 1);
});

test('closed intake blocks new applications even after sign-in or setup', () => {
  for (const identity of [guest, attendee, merchant, otherMerchant]) {
    assert.deepEqual(getMerchantEventAction(identity, 'sunday-social', 'closed'), {
      type: 'closed',
    });
  }
  assert.deepEqual(getMerchantEventAction(guest, 'sunday-social', 'open'), { type: 'sign-in' });
  assert.deepEqual(getMerchantEventAction(attendee, 'sunday-social', 'open'), { type: 'setup' });
});

test('apply resumes from sign-in and setup without creating an application or bookmark', () => {
  const store = createSessionStore();
  const identity = () => ({
    accountId: store.getState().accountId,
    workspace: store.getState().workspace,
    businessId: selectCurrentBusiness(store.getState())?.id ?? null,
  });
  const eventId = 'sunday-social';
  const event = getFixtureEvents(new Date('2026-12-16T04:00:00Z')).find(
    (fixture) => fixture.id === eventId,
  );
  const beforeDeadline = new Date(Date.parse(event.applicationDeadline) - 1000);
  const open = getEventIntakeStatus(event, beforeDeadline);
  assert.deepEqual(getMerchantEventAction(identity(), eventId, open), { type: 'sign-in' });
  store.getState().setPendingAction({ type: 'apply', eventId });
  store.getState().cancelPendingAction();
  assert.equal(store.getState().signIn('personal'), null);
  assert.deepEqual(getMerchantEventAction(identity(), eventId, open), { type: 'setup' });
  store.getState().signOut();
  store.getState().setPendingAction({ type: 'apply', eventId });
  assert.deepEqual(store.getState().signIn('personal'), { type: 'apply', eventId });
  store.getState().completeMerchantSetup('Mock coffee cart', 'Drinks');
  assert.deepEqual(getMerchantEventAction(identity(), eventId, open), {
    type: 'preview',
    waitlist: false,
  });
  assert.deepEqual(
    getMerchantEventAction(
      identity(),
      eventId,
      getEventIntakeStatus(event, new Date(event.applicationDeadline)),
    ),
    { type: 'closed' },
  );
  assert.deepEqual(listMerchantApplications(identity()), []);
  assert.deepEqual(selectSavedIds(store.getState()), []);
  store.getState().signOut();
  store.getState().signIn('dual-role');
  store.getState().setWorkspace('merchant');
  assert.equal(findMerchantApplication(identity(), applicationId)?.eventId, 'weekend-market');
  store.getState().toggleSaved(eventId);
  assert.equal(listMerchantApplications(identity()).length, 1);
  store.getState().setWorkspace('attendee');
  assert.deepEqual(listMerchantApplications(identity()), []);
  assert.deepEqual(selectSavedIds(store.getState()), [eventId]);
});
