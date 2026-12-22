import { router } from 'expo-router';
import { getEventIntakeStatus, getPublicEvent } from '@/features/events/data/events';
import { useSessionStore } from '@/features/session/stores/sessionStore';
import { getMerchantIdentity } from '../hooks/useMerchantIdentity';
import { getMerchantEventAction } from './applications';

export function startMerchantApplication(eventId: string, replace = false): boolean {
  const event = getPublicEvent(eventId);
  if (!event) return false;
  const action = getMerchantEventAction(
    getMerchantIdentity(),
    eventId,
    getEventIntakeStatus(event),
  );
  const navigate = replace ? router.replace : router.push;
  switch (action.type) {
    case 'view':
      navigate({ pathname: '/applications/[id]', params: { id: action.applicationId } });
      return true;
    case 'preview':
      navigate({ pathname: '/application-preview/[id]', params: { id: eventId } });
      return true;
    case 'setup':
      navigate({ pathname: '/business-setup', params: { eventId } });
      return true;
    case 'sign-in':
      useSessionStore.getState().setPendingAction({ type: 'apply', eventId });
      navigate('/sign-in');
      return true;
    case 'closed':
      return false;
  }
}
