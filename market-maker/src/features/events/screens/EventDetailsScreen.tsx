import { tz } from '@date-fns/tz';
import { format } from 'date-fns';
import type { ReactNode } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { CalendarDays, MapPin, Store } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { useDrafts } from '@/features/organizer/drafts/useDrafts';
import { getPublicEvent } from '../data/events';
import { useEventIntakeStatus } from '../hooks/useEventIntakeStatus';
import type { EventIntakeStatus, MarketEvent } from '../types';

type Props = {
  renderActions?: (event: MarketEvent, intake: EventIntakeStatus) => ReactNode;
};

const headerOptions = {
  headerShown: true,
  title: 'Market details',
  headerTintColor: colors.black,
  headerBackTitle: 'Back',
  headerBackButtonDisplayMode: 'generic',
} as const;

export function EventDetailsScreen({ renderActions }: Props) {
  useDrafts();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = typeof id === 'string' ? getPublicEvent(id) : undefined;
  const intake = useEventIntakeStatus(event);

  if (!event) {
    return (
      <SafeAreaView edges={['bottom']} className="flex-1 items-center justify-center bg-canvas p-6">
        <Stack.Screen options={headerOptions} />
        <Text className="text-lg font-bold text-black">Market unavailable</Text>
        <Text className="mt-2 text-center text-sm text-secondary">
          This market is no longer available to browse.
        </Text>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          accessibilityRole="button"
          className="mt-5 min-h-11 justify-center rounded-full bg-black px-5"
        >
          <Text className="font-semibold text-white">Back to discovery</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const eventTimeZone = { in: tz(event.timeZone) };
  const dateTimePattern = 'EEE, MMM d, h:mm a';
  const counts = [
    { label: 'Submitted', value: event.applicationCounts.submitted },
    { label: 'Accepted', value: event.applicationCounts.accepted },
    { label: 'Waitlisted', value: event.applicationCounts.waitlisted },
    { label: 'Secured', value: event.applicationCounts.secured },
  ];

  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-canvas">
      <Stack.Screen options={headerOptions} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="gap-5 px-[22px] pb-8 pt-4"
      >
        <View
          className="overflow-hidden rounded-[20px] p-6"
          style={{ backgroundColor: event.accent }}
        >
          <View className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/50" />
          <Text className="text-xs font-bold uppercase tracking-widest text-secondary">
            {event.organizer}
          </Text>
          <Text className="mt-3 text-[32px] font-bold leading-[37px] tracking-tight text-black">
            {event.title}
          </Text>
          <Text className="mt-3 text-sm font-semibold text-black">{event.city}</Text>
        </View>

        <View className="gap-4 rounded-2xl border border-line bg-white p-4">
          <View className="flex-row items-start gap-3">
            <AppIcon icon={CalendarDays} color={colors.black} size={20} />
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-black">Schedule</Text>
              <Text selectable className="text-sm text-secondary">
                {format(event.startAt, dateTimePattern, eventTimeZone)} –{' '}
                {format(event.endAt, dateTimePattern, eventTimeZone)}
              </Text>
              <Text className="text-xs text-secondary">{event.timeZone}</Text>
            </View>
          </View>
          <View className="flex-row items-start gap-3">
            <AppIcon icon={MapPin} color={colors.black} size={20} />
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-black">Venue</Text>
              <Text selectable className="text-sm text-secondary">
                {[event.place, event.venueAddress, event.city].filter(Boolean).join(', ')}
              </Text>
            </View>
          </View>
          <View className="flex-row items-start gap-3">
            <AppIcon icon={Store} color={colors.black} size={20} />
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-black">Categories</Text>
              <Text className="text-sm text-secondary">{event.categories.join(' · ')}</Text>
            </View>
          </View>
        </View>

        <View className="gap-2">
          <Text className="text-lg font-bold text-black">About this market</Text>
          <Text className="text-sm leading-6 text-secondary">{event.description}</Text>
        </View>

        <View className="gap-4 rounded-2xl border border-line bg-white p-4">
          <View className="flex-row items-start justify-between gap-4">
            <View className="flex-1 gap-1">
              <Text className="text-base font-bold text-black">Merchant registration</Text>
              <Text className="text-sm text-secondary">
                {intake === 'closed'
                  ? 'Applications closed'
                  : intake === 'waitlist'
                    ? 'Waitlist open'
                    : 'Applications open'}
              </Text>
            </View>
            <Text selectable className="text-base font-bold text-black">
              {event.fee}
            </Text>
          </View>
          <View className="flex-row flex-wrap gap-y-4">
            {counts.map(({ label, value }) => (
              <View key={label} className="w-1/2 gap-1">
                <Text selectable className="text-2xl font-bold tabular-nums text-black">
                  {value}
                </Text>
                <Text className="text-sm text-secondary">{label}</Text>
              </View>
            ))}
          </View>
          <Text className="text-sm text-secondary">
            {Math.max(0, event.capacity - event.applicationCounts.secured)} of {event.capacity}{' '}
            stalls unsecured
          </Text>
          {intake !== 'closed' && (
            <Text className="text-xs text-secondary">
              Apply by {format(event.applicationDeadline, dateTimePattern, eventTimeZone)}
            </Text>
          )}
        </View>

        <View className="gap-2">
          <Text className="text-lg font-bold text-black">Market rules</Text>
          {event.rules.map((rule) => (
            <Text key={rule} className="text-sm leading-6 text-secondary">
              • {rule}
            </Text>
          ))}
        </View>
        {renderActions?.(event, intake)}
      </ScrollView>
    </SafeAreaView>
  );
}
