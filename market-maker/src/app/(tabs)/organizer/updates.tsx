import { Text, View } from 'react-native';
import { OrganizerEventPage } from '@/features/organizer/components/OrganizerEventPage';
import { getOrganizerUpdates } from '@/features/organizer/data/organizer-updates';

export default function OrganizerUpdates() {
  return (
    <OrganizerEventPage
      title="Updates"
      renderContent={({ organizerId, eventId }) => {
        const updates = getOrganizerUpdates(organizerId, eventId);
        return (
          <View className="gap-3">
            <Text className="text-base font-bold text-black">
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
      }}
    />
  );
}
