import { Pressable, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { router } from 'expo-router';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { MarketEvent } from '../types';

type Props = { event: MarketEvent; saved: boolean; onToggleSaved: () => void };

export function EventCard({ event, saved, onToggleSaved }: Props) {
  const startAt = new Date(event.startAt);
  const endAt = new Date(event.endAt);
  const dateFormatter = new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    timeZone: event.timeZone,
  });
  const eventTimeZone = { timeZone: event.timeZone };
  const startDateLabel = dateFormatter.format(startAt);
  const endDateLabel = dateFormatter.format(endAt);
  const dateLabel =
    startDateLabel === endDateLabel ? startDateLabel : `${startDateLabel}–${endDateLabel}`;
  return (
    <View className="mb-2 flex-row rounded-2xl border border-line bg-white p-2.5">
      <Pressable
        onPress={() => router.push({ pathname: '/events/[id]', params: { id: event.id } })}
        accessibilityRole="button"
        accessibilityLabel={`View ${event.title}`}
        className="flex-1 flex-row"
      >
        <View
          className="h-[100px] w-[85px] items-center justify-center overflow-hidden rounded-xl p-2"
          style={{ backgroundColor: event.accent }}
        >
          <Text className="text-[8px] font-extrabold tracking-wider text-secondary">
            {startAt.toLocaleDateString('en', { weekday: 'short', ...eventTimeZone }).toUpperCase()}
          </Text>
          <Text className="mt-1 text-[28px] font-bold leading-[31px] text-black">
            {new Intl.DateTimeFormat('en', { day: 'numeric', ...eventTimeZone }).format(startAt)}
          </Text>
          <Text className="text-[9px] font-extrabold tracking-widest text-secondary">
            {startAt.toLocaleDateString('en', { month: 'short', ...eventTimeZone }).toUpperCase()}
          </Text>
        </View>
        <View className="flex-1 justify-center py-0.5 pl-3">
          <View className="min-h-11 flex-row items-center justify-between">
            <Text className="mr-9 flex-1 text-[13px] font-bold text-black" numberOfLines={1}>
              {event.title}
            </Text>
          </View>
          <Text className="mt-1 text-[10px] text-secondary">{event.organizer}</Text>
          <Text className="mt-0.5 text-[10px] text-secondary">
            {event.place} · {dateLabel}
          </Text>
          <View className="mt-2 flex-row items-center justify-between">
            <View className="flex-1 flex-row items-center">
              <View className="mr-1 h-1.5 w-1.5 rounded-full bg-secondary" />
              <Text className="text-[8px] font-bold text-secondary">
                {event.categories.join(' · ')}
              </Text>
            </View>
            <Text className="text-[10px] font-bold text-black">{event.fee}</Text>
          </View>
        </View>
      </Pressable>
      <Pressable
        className="absolute right-2.5 top-2.5 min-h-11 min-w-11 items-center justify-center"
        onPress={onToggleSaved}
        accessibilityRole="button"
        accessibilityLabel={saved ? 'Remove saved event' : 'Save event'}
      >
        <AppIcon
          icon={Heart}
          size={18}
          color={saved ? colors.rose : colors.muted}
          fill={saved ? colors.rose : 'none'}
        />
      </Pressable>
    </View>
  );
}
