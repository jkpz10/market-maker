import { FlatList, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { EventCard } from '@/features/events/components/EventCard';
import { useDrafts } from '@/features/organizer/drafts/useDrafts';
import { getCurrentEventsData } from '@/features/events/data/events';
import { useEventBookmarks } from '@/features/session/hooks/useEventBookmarks';

export function SavedScreen() {
  useDrafts();
  const { savedIds, toggleSaved } = useEventBookmarks();
  const events = getCurrentEventsData().filter(
    (event) => savedIds.includes(event.id) && event.status !== 'draft',
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas">
      <FlatList
        data={events}
        keyExtractor={(event) => event.id}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-[22px] pb-8 pt-4"
        ListHeaderComponent={
          <View className="mb-5">
            <Text
              accessibilityRole="header"
              className="text-[30px] font-bold tracking-tight text-black"
            >
              Saved
            </Text>
            <Text className="mt-1 text-sm text-secondary">
              {events.length} saved {events.length === 1 ? 'market' : 'markets'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <EventCard event={item} saved onToggleSaved={() => toggleSaved(item.id)} />
        )}
        ListEmptyComponent={
          <View className="items-center rounded-2xl border border-line bg-white px-6 py-10">
            <AppIcon icon={Heart} size={32} color={colors.rose} />
            <Text className="mt-4 text-base font-bold text-black">No saved markets yet</Text>
            <Text className="mt-1 text-center text-sm leading-5 text-secondary">
              Tap the heart on a market to keep it here for later.
            </Text>
            <Pressable
              onPress={() => router.navigate('/')}
              accessibilityRole="button"
              className="mt-5 min-h-11 items-center justify-center rounded-full bg-black px-5"
            >
              <Text className="text-sm font-bold text-white">Explore markets</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}
