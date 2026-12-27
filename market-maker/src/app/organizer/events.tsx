import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { formatEventDateRange } from '@/features/events/utils/dateRange';
import { getOwnedOrganizerEvents } from '@/features/organizer/data/organizer-events';
import {
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';

export default function OrganizerEvents() {
  const organizer = useSessionStore(selectCurrentOrganizer);
  const eligible = useSessionStore(selectIsOrganizerWorkspace);
  const selectedId = useSessionStore((state) => state.selectedOrganizerEventId);
  const selectEvent = useSessionStore((state) => state.selectOrganizerEvent);
  if (!eligible || !organizer) return null;
  const events = getOwnedOrganizerEvents(organizer.id);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="gap-4 px-[22px] pb-8 pt-4"
      >
        <View className="gap-1">
          <Text className="text-xs font-semibold text-secondary">{organizer.name}</Text>
          <Text
            accessibilityRole="header"
            className="text-[30px] font-bold tracking-tight text-black"
          >
            Events
          </Text>
          <Text className="text-sm text-secondary">
            Select an event to manage its applications and updates.
          </Text>
        </View>
        {events.length === 0 && (
          <Text className="text-sm text-secondary">You have no events yet.</Text>
        )}
        {events.map((event) => {
          const selected = selectedId === event.id;
          return (
            <Pressable
              key={event.id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${event.title}, ${formatEventDateRange(event)}, ${event.place}, ${event.status}`}
              onPress={() => {
                selectEvent(event.id);
                router.navigate({ pathname: '/organizer', params: { eventId: event.id } });
              }}
              className="flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
            >
              <View className="flex-1 gap-1">
                <Text className="text-base font-bold text-black">{event.title}</Text>
                <Text className="text-sm text-secondary">
                  {formatEventDateRange(event)} · {event.place}
                </Text>
                <Text className="text-xs capitalize text-secondary">{event.status}</Text>
              </View>
              {selected && <AppIcon icon={Check} color={colors.black} />}
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
