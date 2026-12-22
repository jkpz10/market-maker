import { Pressable, Text } from 'react-native';
import { mockSessionEnabled } from '@/features/session/mockMode';
import type { EventIntakeStatus } from '@/features/events/types';
import { useMerchantIdentity } from '../hooks/useMerchantIdentity';
import { getMerchantEventAction } from '../services/applications';
import { startMerchantApplication } from '../services/applicationNavigation';

export function MerchantApplyButton({
  eventId,
  intake,
}: {
  eventId: string;
  intake: EventIntakeStatus;
}) {
  const { identity } = useMerchantIdentity();
  if (!mockSessionEnabled) return null;
  const action = getMerchantEventAction(identity, eventId, intake);
  const closed = action.type === 'closed';
  const label =
    action.type === 'view'
      ? 'View application'
      : closed
        ? 'Registration closed'
        : intake === 'waitlist'
          ? 'Join waitlist'
          : 'Apply as merchant';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: closed }}
      disabled={closed}
      onPress={() => startMerchantApplication(eventId)}
      className={`min-h-12 items-center justify-center rounded-full px-5 ${closed ? 'border border-line bg-canvas' : 'bg-black'}`}
    >
      <Text className={`text-sm font-bold ${closed ? 'text-secondary' : 'text-white'}`}>
        {label}
      </Text>
    </Pressable>
  );
}
