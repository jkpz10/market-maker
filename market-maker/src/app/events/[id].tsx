import { EventDetailsScreen } from '@/features/events/screens/EventDetailsScreen';
import { EventSaveButton } from '@/features/saved/components/EventSaveButton';

export default function EventDetailsRoute() {
  return <EventDetailsScreen renderActions={(event) => <EventSaveButton eventId={event.id} />} />;
}
