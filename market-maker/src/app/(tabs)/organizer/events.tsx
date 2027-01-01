import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { formatEventDateRange } from '@/features/events/utils/dateRange';
import { retryDraftStorage, useDrafts } from '@/features/organizer/drafts/useDrafts';
import { getOwnedOrganizerEvents } from '@/features/organizer/data/organizer-events';
import {
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';

export default function OrganizerEvents() {
  const drafts = useDrafts();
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
        <Pressable
          accessibilityRole="button"
          disabled={drafts.status !== 'ready'}
          onPress={() => router.push('/organizer-draft')}
          className="min-h-12 items-center justify-center rounded-xl bg-black"
        >
          <Text className="font-bold text-white">Create draft</Text>
        </Pressable>
        {drafts.status === 'loading' && (
          <Text className="text-sm text-secondary">Loading saved events…</Text>
        )}
        {drafts.status === 'error' && (
          <Pressable accessibilityRole="button" onPress={retryDraftStorage}>
            <Text className="text-sm text-red-700">Unable to load saved events. Tap to retry.</Text>
          </Pressable>
        )}
        {events.length === 0 && (
          <Text className="text-sm text-secondary">You have no events yet.</Text>
        )}
        {events.map((event) => {
          const selected = selectedId === event.id;
          return (
            <View key={event.id} className="gap-2 rounded-2xl border border-line bg-white p-4">
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`${event.title}, ${formatEventDateRange(event)}, ${event.place}, ${event.status}`}
                onPress={() => {
                  selectEvent(event.id);
                  router.navigate({ pathname: '/organizer', params: { eventId: event.id } });
                }}
                className="flex-row items-center gap-3"
              >
                <View className="flex-1 gap-1">
                  <Text className="text-base font-bold text-black">{event.title}</Text>
                  <Text className="text-sm text-secondary">
                    {formatEventDateRange(event)} · {event.place}
                  </Text>
                  <Text className="text-xs capitalize text-secondary">{event.publicationMode === 'interest' && event.status === 'published' ? 'Gathering interest' : event.status}</Text>
                </View>
                {selected && <AppIcon icon={Check} color={colors.black} />}
              </Pressable>
              {event.status === 'draft' && (
                <Pressable
                  accessibilityRole="button"
                  disabled={drafts.status !== 'ready'}
                  onPress={() => router.push({ pathname: '/organizer-preview', params: { id: event.id } })}
                  className="min-h-11 items-center justify-center rounded-xl bg-black"
                >
                  <Text className="font-semibold text-white">Preview & publish</Text>
                </Pressable>
              )}
              <View className="flex-row gap-4">
                <Pressable
                  accessibilityRole="button"
                  disabled={drafts.status !== 'ready'}
                  onPress={() =>
                    router.push({ pathname: '/organizer-draft', params: { sourceId: event.id } })
                  }
                  className="min-h-11 justify-center"
                >
                  <Text className="font-semibold text-black">Edit event</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  disabled={drafts.status !== 'ready'}
                  onPress={() =>
                    router.push({
                      pathname: '/organizer-draft',
                      params: { sourceId: event.id, mode: 'duplicate' },
                    })
                  }
                  className="min-h-11 justify-center"
                >
                  <Text className="font-semibold text-black">Duplicate</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
