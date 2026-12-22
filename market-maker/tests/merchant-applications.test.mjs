import assert from 'node:assert/strict';
import test from 'node:test';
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
