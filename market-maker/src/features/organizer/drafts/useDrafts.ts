import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { draftRepository } from './draft-repository';
import { mockSessionEnabled } from '@/features/session/mockMode';

if (mockSessionEnabled) void draftRepository.hydrate(AsyncStorage);

export function useDrafts() {
  return useSyncExternalStore(draftRepository.subscribe, draftRepository.getSnapshot);
}

export function retryDraftStorage() {
  return draftRepository.hydrate();
}
