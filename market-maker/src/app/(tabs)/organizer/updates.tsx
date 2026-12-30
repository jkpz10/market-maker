import { Text, View } from 'react-native';
import { OrganizerEventPage } from '@/features/organizer/components/OrganizerEventPage';
import { DashboardLoadState } from '@/features/organizer/components/DashboardLoadState';
import { useOrganizerDashboard } from '@/features/organizer/hooks/useOrganizerDashboard';

function UpdatesContent({ organizerId, eventId }: { organizerId: string; eventId: string }) {
  const { state, retry } = useOrganizerDashboard(organizerId, eventId);
  if (state.status !== 'success') return <DashboardLoadState state={state} retry={retry} />;
  const updates = state.snapshot.unreadUpdates;
  return (
    <View className="gap-3">
      <Text accessibilityRole="header" className="text-base font-bold text-black">
        Unread updates ({updates.length})
      </Text>
      {updates.length === 0 && (
        <Text className="text-sm text-secondary">No unread updates for this event.</Text>
      )}
      {updates.map((update) => (
        <View key={update.id} className="gap-1 rounded-2xl border border-line bg-white p-4">
          <Text className="text-sm font-bold text-black">{update.title}</Text>
          <Text className="text-sm text-secondary">{update.description}</Text>
        </View>
      ))}
    </View>
  );
}

export default function OrganizerUpdates() {
  return (
    <OrganizerEventPage
      title="Updates"
      renderContent={({ organizerId, eventId }) => (
        <UpdatesContent
          key={JSON.stringify([organizerId, eventId])}
          organizerId={organizerId}
          eventId={eventId}
        />
      )}
    />
  );
}
