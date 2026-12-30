import { OrganizerEventPage } from '@/features/organizer/components/OrganizerEventPage';
import { OrganizerDashboardScreen } from '@/features/organizer/screens/OrganizerDashboardScreen';

export default function OrganizerDashboard() {
  return (
    <OrganizerEventPage
      title="Dashboard"
      renderContent={({ organizerId, eventId }) => (
        <OrganizerDashboardScreen
          key={JSON.stringify([organizerId, eventId])}
          organizerId={organizerId}
          eventId={eventId}
        />
      )}
    />
  );
}
