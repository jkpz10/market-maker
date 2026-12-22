import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionStore,
  selectSavedIds,
  selectCurrentBusiness,
} from '../src/features/session/stores/createSessionStore.ts';

test('guest save resumes once on sign-in and a cancelled action does not change bookmarks', () => {
  const store = createSessionStore();
  store.getState().setPendingAction({ type: 'save', eventId: 'weekend-market' });
  store.getState().cancelPendingAction();
  store.getState().signIn('personal');
  assert.deepEqual(selectSavedIds(store.getState()), []);
  store.getState().signOut();
  store.getState().setPendingAction({ type: 'save', eventId: 'weekend-market' });
  store.getState().signIn('personal');
  store.getState().signIn('personal');
  assert.deepEqual(selectSavedIds(store.getState()), ['weekend-market']);
  assert.equal(store.getState().pendingAction, null);
});

test('bookmarks are isolated per account and shared across eligible workspaces', () => {
  const store = createSessionStore();
  store.getState().signIn('personal');
  store.getState().toggleSaved('weekend-market');
  store.getState().setWorkspace('merchant');
  assert.equal(store.getState().workspace, 'attendee');
  store.getState().signOut();
  assert.deepEqual(selectSavedIds(store.getState()), []);
  store.getState().signIn('dual-role');
  assert.deepEqual(selectSavedIds(store.getState()), []);
  store.getState().toggleSaved('sunday-social');
  store.getState().setWorkspace('merchant');
  assert.equal(selectCurrentBusiness(store.getState()).id, 'business-river-coffee');
  assert.deepEqual(selectSavedIds(store.getState()), ['sunday-social']);
  store.getState().signOut();
  store.getState().signIn('personal');
  assert.deepEqual(selectSavedIds(store.getState()), ['weekend-market']);
  store.getState().toggleSaved('weekend-market');
  assert.deepEqual(selectSavedIds(store.getState()), []);
});

test('mock account deletion clears its data without affecting another account', () => {
  const store = createSessionStore();
  store.getState().signIn('personal');
  store.getState().toggleSaved('weekend-market');
  store.getState().completeMerchantSetup('Test shop', 'Food');
  store.getState().signOut();
  store.getState().signIn('dual-role');
  store.getState().toggleSaved('sunday-social');
  store.getState().signOut();
  store.getState().signIn('personal');
  store.getState().deleteMockAccount();
  assert.equal(store.getState().workspace, 'guest');
  store.getState().signIn('personal');
  assert.deepEqual(selectSavedIds(store.getState()), []);
  assert.equal(selectCurrentBusiness(store.getState()), undefined);
  store.getState().signIn('dual-role');
  assert.deepEqual(selectSavedIds(store.getState()), ['sunday-social']);
});
