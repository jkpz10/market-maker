import { Pressable, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { MarketEvent } from '../types';

type Props = { event: MarketEvent; saved: boolean; onToggleSaved: () => void };

export function EventCard({ event, saved, onToggleSaved }: Props) {
  const dateParts = event.date.split(' ');
  return (
    <View className="mb-2 flex-row rounded-2xl border border-line bg-white p-2.5">
      <View
        className="h-[100px] w-[85px] items-center justify-center overflow-hidden rounded-xl p-2"
        style={{ backgroundColor: event.accent }}
      >
        <Text className="text-[7px] font-extrabold tracking-wider text-[#4F5B51]">{event.day}</Text>
        <Text className="mt-1 text-[28px] font-bold leading-[31px] text-[#202820]">
          {dateParts[1]?.replace('-', '') ?? '21'}
        </Text>
        <Text className="text-[9px] font-extrabold tracking-widest text-[#4F5B51]">
          {dateParts[0]}
        </Text>
        <View className="absolute -right-5 -top-5 h-[50px] w-[50px] rounded-full bg-white/60" />
      </View>
      <View className="flex-1 justify-center py-0.5 pl-3">
        <View className="flex-row items-center justify-between">
          <Text className="mr-2 flex-1 text-[13px] font-bold text-black" numberOfLines={1}>
            {event.title}
          </Text>
          <Pressable
            className="min-h-11 min-w-11 items-center justify-center"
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
        <Text className="mt-1 text-[10px] text-secondary">{event.organizer}</Text>
        <Text className="mt-0.5 text-[10px] text-secondary">{event.place}</Text>
        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-1 flex-row items-center">
            <View className="mr-1 h-1.5 w-1.5 rounded-full bg-secondary" />
            <Text className="text-[8px] font-bold text-secondary">{event.tag}</Text>
          </View>
          <Text className="text-[10px] font-bold text-black">{event.fee}</Text>
        </View>
      </View>
    </View>
  );
}
