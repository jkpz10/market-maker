import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockSessionEnabled } from '../mockMode';
import { createSessionStore } from './createSessionStore';

export {
  mockAccounts,
  selectCurrentAccount,
  selectCurrentBusiness,
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  selectSelectedOrganizerEvent,
  selectSavedIds,
  selectWorkspace,
} from './createSessionStore';
export type {
  BusinessCategory,
  MockAccountId,
  MockBusiness,
  PendingAction,
  Workspace,
} from '../types';

export const useSessionStore = createSessionStore(mockSessionEnabled ? AsyncStorage : undefined);
