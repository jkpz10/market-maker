import { useCallback, type ReactNode } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { formatEventDateRange } from '@/features/events/utils/dateRange';
import {
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';
import { useDrafts } from '../drafts/useDrafts';
import { getOwnedOrganizerEvent } from '../data/organizer-events';

export function OrganizerEventPage({
  title,
  renderContent,
}: {
  title: string;
  renderContent: (selection: { organizerId: string; eventId: string }) => ReactNode;
}) {
  const eligible = useSessionStore(selectIsOrganizerWorkspace);
  const organizer = useSessionStore(selectCurrentOrganizer);
  useDrafts();
  const selectedId = useSessionStore((state) => state.selectedOrganizerEventId);
  const selected =
    organizer && selectedId ? getOwnedOrganizerEvent(organizer.id, selectedId) : undefined;
  const selectEvent = useSessionStore((state) => state.selectOrganizerEvent);
  const { eventId } = useLocalSearchParams<{ eventId?: string | string[] }>();
  const requested =
    typeof eventId === 'string' && organizer
      ? getOwnedOrganizerEvent(organizer.id, eventId)
      : undefined;
  const unavailable = eventId !== undefined && !requested;

  useFocusEffect(
    useCallback(() => {
      if (eligible && requested) {
        selectEvent(requested.id);
        router.setParams({ eventId: undefined });
      }
    }, [eligible, requested, selectEvent]),
  );

  if (!eligible || !organizer) return null;
  const event = unavailable ? undefined : (requested ?? selected);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="gap-5 px-[22px] pb-8 pt-4"
      >
        <View className="gap-1">
          <Text className="text-xs font-semibold text-secondary">{organizer.name}</Text>
          <Text
            accessibilityRole="header"
            className="text-[30px] font-bold tracking-tight text-black"
          >
            {title}
          </Text>
        </View>
        {event ? (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Change event, currently ${event.title}, ${formatEventDateRange(event)}, ${event.place}`}
              onPress={() => router.navigate('/organizer/events')}
              className="flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
            >
              <View className="flex-1 gap-1">
                <Text className="text-xs font-semibold text-secondary">Selected event</Text>
                <Text className="text-lg font-bold text-black">{event.title}</Text>
                <Text className="text-sm text-secondary">
                  {formatEventDateRange(event)} · {event.place}
                </Text>
                <Text className="text-xs capitalize text-secondary">{event.status}</Text>
              </View>
              <AppIcon icon={ChevronDown} />
            </Pressable>
            {renderContent({ organizerId: organizer.id, eventId: event.id })}
          </>
        ) : (
          <View className="gap-3 rounded-2xl border border-line bg-white p-4">
            <Text className="text-base font-bold text-black">
              {unavailable ? 'Event unavailable' : 'No event selected'}
            </Text>
            <Text className="text-sm text-secondary">
              Choose an event from your organizer workspace.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (unavailable) router.setParams({ eventId: undefined });
                router.navigate('/organizer/events');
              }}
              className="min-h-11 justify-center"
            >
              <Text className="font-semibold text-black">View events</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
