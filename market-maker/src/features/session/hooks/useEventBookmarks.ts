import { Alert } from 'react-native';
import { mockSessionEnabled } from '../mockMode';
import { router } from 'expo-router';
import { selectSavedIds, useSessionStore } from '../stores/sessionStore';

export function useEventBookmarks() {
  const savedIds = useSessionStore(selectSavedIds);
  const accountId = useSessionStore((state) => state.accountId);
  const toggle = useSessionStore((state) => state.toggleSaved);
  const setPendingAction = useSessionStore((state) => state.setPendingAction);

  function toggleSaved(eventId: string) {
    if (accountId) {
      toggle(eventId);
      return;
    }
    if (!mockSessionEnabled) {
      Alert.alert('Sign-in unavailable', 'Account services are not connected yet.');
      return;
    }
    setPendingAction({ type: 'save', eventId });
    router.push('/sign-in');
  }

  return { savedIds, toggleSaved };
}
