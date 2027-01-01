import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import {
  getOwnedOrganizerEvent,
  getOwnedOrganizerEvents,
} from '../../organizer/data/organizer-events.ts';
import type {
  BusinessCategory,
  MockAccount,
  MockAccountId,
  MockBusiness,
  PendingAction,
  Workspace,
} from '../types';

export const mockAccounts: readonly MockAccount[] = [
  { id: 'personal', name: 'Alex Reyes', initials: 'AR' },
  { id: 'dual-role', name: 'Sam Cruz', initials: 'SC' },
  {
    id: 'organizer',
    name: 'Jamie Santos',
    initials: 'JS',
    organizer: { id: 'organizer-habi', name: 'Habi Collective', verification: 'verified' },
  },
  {
    id: 'pending-organizer',
    name: 'Taylor Reyes',
    initials: 'TR',
    organizer: { id: 'organizer-pending', name: 'Local Pop-ups', verification: 'pending' },
  },
];

const initialBusinesses = {
  'dual-role': { id: 'business-river-coffee', name: 'River Coffee Cart', category: 'Drinks' },
} satisfies Partial<Record<MockAccountId, MockBusiness>>;

const emptyIds: string[] = [];

type SessionState = {
  accountId: MockAccountId | null;
  workspace: Workspace;
  businesses: Partial<Record<MockAccountId, MockBusiness>>;
  lastWorkspace: Partial<Record<MockAccountId, Exclude<Workspace, 'guest'>>>;
  bookmarks: Partial<Record<MockAccountId, string[]>>;
  reviewRequested: boolean;
  requestOrganizerReview: () => void;
  pendingAction: PendingAction | null;
  selectedOrganizerEventId: string | null;
  selectOrganizerEvent: (eventId: string) => void;
  hasHydrated: boolean;
  setHasHydrated: () => void;
  setPendingAction: (action: PendingAction) => void;
  cancelPendingAction: () => void;
  signIn: (accountId: MockAccountId) => PendingAction | null;
  signOut: () => void;
  setWorkspace: (workspace: Exclude<Workspace, 'guest'>) => void;
  completeMerchantSetup: (name: string, category: BusinessCategory) => void;
  toggleSaved: (eventId: string) => void;
  deleteMockAccount: () => void;
};

export const selectCurrentAccount = (state: SessionState) =>
  mockAccounts.find((account) => account.id === state.accountId);
export const selectCurrentOrganizer = (state: SessionState) =>
  selectCurrentAccount(state)?.organizer;
export const selectIsOrganizerWorkspace = (state: SessionState) =>
  state.workspace === 'organizer' && Boolean(selectCurrentOrganizer(state));
export const selectSelectedOrganizerEvent = (state: SessionState) => {
  const organizer = selectCurrentOrganizer(state);
  return selectIsOrganizerWorkspace(state) && organizer && state.selectedOrganizerEventId
    ? getOwnedOrganizerEvent(organizer.id, state.selectedOrganizerEventId)
    : undefined;
};

function defaultOrganizerEvent(accountId: MockAccountId | null, workspace: Workspace) {
  const organizer = mockAccounts.find((account) => account.id === accountId)?.organizer;
  return workspace === 'organizer' && organizer
    ? (getOwnedOrganizerEvents(organizer.id)[0]?.id ?? null)
    : null;
}

export const selectWorkspace = (state: SessionState) => state.workspace;
export const selectCurrentBusiness = (state: SessionState) =>
  state.accountId ? state.businesses[state.accountId] : undefined;
export const selectSavedIds = (state: SessionState) =>
  state.accountId ? (state.bookmarks[state.accountId] ?? emptyIds) : emptyIds;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isBusinessCategory(value: unknown): value is BusinessCategory {
  return (
    value === 'Food' ||
    value === 'Drinks' ||
    value === 'Non-food' ||
    value === 'Supplier' ||
    value === 'Catering'
  );
}

function restoreSession(persisted: unknown, current: SessionState): SessionState {
  if (!isRecord(persisted)) return current;
  const accountId = mockAccounts.find((account) => account.id === persisted.accountId)?.id ?? null;
  const businesses: SessionState['businesses'] = {};
  const lastWorkspace: SessionState['lastWorkspace'] = {};
  const persistedBusinesses = isRecord(persisted.businesses)
    ? persisted.businesses
    : current.businesses;
  const persistedWorkspaces = isRecord(persisted.lastWorkspace) ? persisted.lastWorkspace : {};
  for (const account of mockAccounts) {
    const business = persistedBusinesses[account.id];
    const expectedId =
      account.id === 'dual-role' ? 'business-river-coffee' : `business-${account.id}`;
    if (
      isRecord(business) &&
      typeof business.id === 'string' &&
      (business.id === expectedId || business.id === `business-${account.id}`) &&
      typeof business.name === 'string' &&
      business.name.trim() &&
      isBusinessCategory(business.category)
    ) {
      businesses[account.id] = {
        id: business.id,
        name: business.name,
        category: business.category,
      };
    }
    if (persistedWorkspaces[account.id] === 'merchant' && businesses[account.id])
      lastWorkspace[account.id] = 'merchant';
    else if (persistedWorkspaces[account.id] === 'organizer' && account.organizer)
      lastWorkspace[account.id] = 'organizer';
    else if (persistedWorkspaces[account.id] === 'attendee') lastWorkspace[account.id] = 'attendee';
  }
  const workspace = !accountId
    ? 'guest'
    : persisted.workspace === 'merchant' && businesses[accountId]
      ? 'merchant'
      : persisted.workspace === 'organizer' &&
          mockAccounts.find((account) => account.id === accountId)?.organizer
        ? 'organizer'
        : 'attendee';
  if (accountId && workspace !== 'guest') lastWorkspace[accountId] = workspace;
  return {
    ...current,
    accountId,
    workspace,
    reviewRequested: persisted.reviewRequested === true,
    businesses,
    lastWorkspace,
    selectedOrganizerEventId: defaultOrganizerEvent(accountId, workspace),
  };
}

export function createSessionStore(storage?: StateStorage) {
  return create<SessionState>()(
    persist(
      (set, get) => ({
        accountId: null,
        workspace: 'guest',
        businesses: initialBusinesses,
        lastWorkspace: {},
        bookmarks: {},
        reviewRequested: false,
        requestOrganizerReview: () => {
          if (selectCurrentOrganizer(get())?.verification === 'pending' && selectIsOrganizerWorkspace(get()))
            set({ reviewRequested: true });
        },
        pendingAction: null,
        selectedOrganizerEventId: null,
        selectOrganizerEvent: (eventId) => {
          const state = get();
          const organizer = selectCurrentOrganizer(state);
          if (
            selectIsOrganizerWorkspace(state) &&
            organizer &&
            getOwnedOrganizerEvent(organizer.id, eventId)
          )
            set({ selectedOrganizerEventId: eventId });
        },
        hasHydrated: !storage,
        setHasHydrated: () => set({ hasHydrated: true }),
        setPendingAction: (pendingAction) => set({ pendingAction }),
        cancelPendingAction: () => set({ pendingAction: null }),
        signIn: (accountId) => {
          const { pendingAction, lastWorkspace, businesses, bookmarks } = get();
          const account = mockAccounts.find((entry) => entry.id === accountId);
          if (!account) return null;
          const preferredWorkspace = lastWorkspace[accountId];
          const workspace =
            preferredWorkspace === 'merchant' && businesses[accountId]
              ? 'merchant'
              : !pendingAction &&
                  account.organizer &&
                  (preferredWorkspace === 'organizer' || !preferredWorkspace)
                ? 'organizer'
                : 'attendee';
          const savedIds = bookmarks[accountId] ?? emptyIds;
          set({
            accountId,
            workspace,
            selectedOrganizerEventId: defaultOrganizerEvent(accountId, workspace),
            pendingAction: null,
            bookmarks:
              pendingAction?.type === 'save'
                ? {
                    ...bookmarks,
                    [accountId]: savedIds.includes(pendingAction.eventId)
                      ? savedIds
                      : [...savedIds, pendingAction.eventId],
                  }
                : bookmarks,
          });
          return pendingAction;
        },
        signOut: () =>
          set({
            accountId: null,
            workspace: 'guest',
            pendingAction: null,
            selectedOrganizerEventId: null,
          }),
        setWorkspace: (workspace) => {
          const state = get();
          const { accountId, businesses, lastWorkspace } = state;
          if (
            !accountId ||
            (workspace === 'merchant' && !businesses[accountId]) ||
            (workspace === 'organizer' && !selectCurrentOrganizer(state))
          )
            return;
          set({
            workspace,
            lastWorkspace: { ...lastWorkspace, [accountId]: workspace },
            selectedOrganizerEventId:
              workspace === state.workspace
                ? state.selectedOrganizerEventId
                : defaultOrganizerEvent(accountId, workspace),
          });
        },
        completeMerchantSetup: (name, category) => {
          const { accountId, businesses, lastWorkspace } = get();
          if (!accountId || !name.trim()) return;
          const existing = businesses[accountId];
          set({
            businesses: {
              ...businesses,
              [accountId]: {
                id: existing?.id ?? `business-${accountId}`,
                name: name.trim(),
                category,
              },
            },
            workspace: 'merchant',
            selectedOrganizerEventId: null,
            lastWorkspace: { ...lastWorkspace, [accountId]: 'merchant' },
          });
        },
        toggleSaved: (eventId) => {
          const { accountId, bookmarks } = get();
          if (!accountId) return;
          const ids = bookmarks[accountId] ?? emptyIds;
          set({
            bookmarks: {
              ...bookmarks,
              [accountId]: ids.includes(eventId)
                ? ids.filter((id) => id !== eventId)
                : [...ids, eventId],
            },
          });
        },
        deleteMockAccount: () => {
          const { accountId, bookmarks, lastWorkspace, businesses } = get();
          if (!accountId) return;
          const nextBookmarks = { ...bookmarks };
          const nextWorkspaces = { ...lastWorkspace };
          const nextBusinesses = { ...businesses };
          delete nextBookmarks[accountId];
          delete nextWorkspaces[accountId];
          delete nextBusinesses[accountId];
          set({
            accountId: null,
            workspace: 'guest',
            selectedOrganizerEventId: null,
            pendingAction: null,
            bookmarks: nextBookmarks,
            lastWorkspace: nextWorkspaces,
            businesses: nextBusinesses,
          });
        },
      }),
      {
        name: 'market-maker-mock-session-v1',
        storage: createJSONStorage(
          () =>
            storage ?? {
              getItem: () => null,
              setItem: () => undefined,
              removeItem: () => undefined,
            },
        ),
        partialize: ({ accountId, workspace, businesses, lastWorkspace, reviewRequested }) => ({
          reviewRequested,
          accountId,
          workspace,
          businesses,
          lastWorkspace,
        }),
        merge: restoreSession,
        onRehydrateStorage: (state) => () => state.setHasHydrated(),
      },
    ),
  );
}
