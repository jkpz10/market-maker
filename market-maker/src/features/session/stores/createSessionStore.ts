import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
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
  pendingAction: PendingAction | null;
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
export const selectWorkspace = (state: SessionState) => state.workspace;
export const selectCurrentBusiness = (state: SessionState) =>
  state.accountId ? state.businesses[state.accountId] : undefined;
export const selectSavedIds = (state: SessionState) =>
  state.accountId ? (state.bookmarks[state.accountId] ?? emptyIds) : emptyIds;

export function createSessionStore(storage?: StateStorage) {
  return create<SessionState>()(
    persist(
      (set, get) => ({
        accountId: null,
        workspace: 'guest',
        businesses: initialBusinesses,
        lastWorkspace: {},
        bookmarks: {},
        pendingAction: null,
        hasHydrated: !storage,
        setHasHydrated: () => set({ hasHydrated: true }),
        setPendingAction: (pendingAction) => set({ pendingAction }),
        cancelPendingAction: () => set({ pendingAction: null }),
        signIn: (accountId) => {
          const { pendingAction, lastWorkspace, businesses, bookmarks } = get();
          const workspace =
            lastWorkspace[accountId] === 'merchant' && businesses[accountId]
              ? 'merchant'
              : 'attendee';
          const savedIds = bookmarks[accountId] ?? emptyIds;
          set({
            accountId,
            workspace,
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
        signOut: () => set({ accountId: null, workspace: 'guest', pendingAction: null }),
        setWorkspace: (workspace) => {
          const { accountId, businesses, lastWorkspace } = get();
          if (!accountId || (workspace === 'merchant' && !businesses[accountId])) return;
          set({ workspace, lastWorkspace: { ...lastWorkspace, [accountId]: workspace } });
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
        partialize: ({ accountId, workspace, businesses, lastWorkspace }) => ({
          accountId,
          workspace,
          businesses,
          lastWorkspace,
        }),
        onRehydrateStorage: (state) => () => state.setHasHydrated(),
      },
    ),
  );
}
