import { Pressable, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { router } from 'expo-router';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { MarketEvent } from '../types';

type Props = { event: MarketEvent; saved: boolean; onToggleSaved: () => void };

export function FeaturedEventCard({ event, saved, onToggleSaved }: Props) {
  const date = new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    timeZone: event.timeZone,
  }).format(new Date(event.startAt));
  return (
    <View className="mr-3 w-[310px] overflow-hidden rounded-[19px] border border-line bg-white">
      <Pressable
        onPress={() => router.push({ pathname: '/events/[id]', params: { id: event.id } })}
        accessibilityRole="button"
        accessibilityLabel={`View ${event.title}`}
      >
        <View
          className="h-[150px] justify-center overflow-hidden"
          style={{ backgroundColor: event.accent }}
        >
          <View className="absolute -right-5 -top-7 h-[148px] w-[148px] rounded-full bg-white/60" />
          <View className="absolute -bottom-[88px] right-[35px] h-[145px] w-40 rounded-t-full bg-[#FFB98D]" />
          <View className="ml-5">
            <Text className="text-[9px] font-extrabold tracking-widest text-secondary">
              {event.organizer.toUpperCase()} PRESENTS
            </Text>
            <Text
              className="mt-2 text-[25px] font-bold leading-[28px] tracking-tight text-black"
              numberOfLines={2}
            >
              {event.title}
            </Text>
            <Text className="mt-2 text-[9px] font-bold tracking-widest text-secondary">
              {date.toUpperCase()} · {event.city.toUpperCase()}
            </Text>
          </View>
          <View className="absolute bottom-4 right-4 h-[45px] w-[45px] items-center justify-center rounded-full bg-white">
            <Text className="text-center text-[10px] font-black leading-[10px] text-black">
              POP{'\n'}UP
            </Text>
          </View>
        </View>
        <View className="px-4 py-3">
          <View className="flex-row items-center">
            <View className="min-h-11 flex-1 justify-center pr-[52px]">
              <Text className="text-[15px] font-bold text-black" numberOfLines={1}>
                {event.title}
              </Text>
              <Text className="mt-1 text-[11px] text-secondary">{event.place}</Text>
            </View>
          </View>
          <View className="mt-3 flex-row items-center justify-between border-t border-line pt-2.5">
            <Text className="text-[10px] font-bold text-secondary">{event.tag}</Text>
            <Text className="text-[11px] font-bold text-black">{event.fee}</Text>
          </View>
        </View>
      </Pressable>
      <Pressable
        onPress={onToggleSaved}
        className="absolute right-4 top-[162px] h-11 w-11 items-center justify-center rounded-full border border-line"
        accessibilityRole="button"
        accessibilityLabel={saved ? 'Remove saved event' : 'Save event'}
      >
        <AppIcon icon={Heart} size={19} color={colors.rose} fill={saved ? colors.rose : 'none'} />
      </Pressable>
    </View>
  );
}
