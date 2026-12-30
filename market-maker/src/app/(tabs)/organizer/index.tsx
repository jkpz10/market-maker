import { Text, View } from 'react-native';
import { OrganizerEventPage } from '@/features/organizer/components/OrganizerEventPage';
import { getOwnedOrganizerEvent } from '@/features/organizer/data/organizer-events';

export default function OrganizerDashboard() {
  return (
    <OrganizerEventPage
      title="Dashboard"
      renderContent={({ organizerId, eventId }) => {
        const event = getOwnedOrganizerEvent(organizerId, eventId);
        if (!event) return null;
        return (
          <View className="gap-2 rounded-2xl border border-line bg-white p-4">
            <Text className="text-base font-bold text-black">Event overview</Text>
            <Text className="text-sm text-secondary">
              {event.capacity} merchant spaces · {event.fee} booth fee
            </Text>
          </View>
        );
      }}
    />
  );
}
