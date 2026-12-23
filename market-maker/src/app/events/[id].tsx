import { EventDetailsScreen } from '@/features/events/screens/EventDetailsScreen';
import { MerchantApplyButton } from '@/features/merchant/components/MerchantApplyButton';
import { EventSaveButton } from '@/features/saved/components/EventSaveButton';

export default function EventDetailsRoute() {
  return (
    <EventDetailsScreen
      renderActions={(event, intake) => (
        <>
          <MerchantApplyButton eventId={event.id} intake={intake} />
          <EventSaveButton eventId={event.id} />
        </>
      )}
    />
  );
}
