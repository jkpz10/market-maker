import { Pressable, Text, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';

type Props = { saved: boolean; onToggleSaved: () => void };

export function FeaturedEventCard({ saved, onToggleSaved }: Props) {
  return (
    <View className="mt-3.5 overflow-hidden rounded-[19px] border border-line bg-white">
      <View className="h-[170px] justify-center overflow-hidden bg-[#E7DFFF]">
        <View className="absolute -right-5 -top-7 h-[148px] w-[148px] rounded-full bg-[#FFD76A]" />
        <View className="absolute -bottom-[88px] right-[35px] h-[145px] w-40 rounded-t-full bg-[#FFB98D]" />
        <View className="ml-5">
          <Text className="text-[9px] font-extrabold tracking-widest text-secondary">
            HABI COLLECTIVE PRESENTS
          </Text>
          <Text className="mt-2 text-[27px] font-bold leading-[29px] tracking-tight text-black">
            A weekend{'\n'}made local.
          </Text>
          <Text className="mt-2 text-[9px] font-bold tracking-widest text-secondary">
            JANUARY 09 — 10 · CENTRIO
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
          <View className="flex-1">
            <Text className="text-[15px] font-bold text-black">The Weekend Market</Text>
            <Text className="mt-1 text-[11px] text-secondary">Centrio Ayala Mall · Jan 09–10</Text>
          </View>
          <Pressable
            onPress={onToggleSaved}
            className="ml-2 h-11 w-11 items-center justify-center rounded-full border border-line"
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove saved event' : 'Save event'}
          >
            <AppIcon
              icon={Heart}
              size={19}
              color={colors.rose}
              fill={saved ? colors.rose : 'none'}
            />
          </Pressable>
        </View>
        <View className="mt-3 flex-row items-center justify-between border-t border-line pt-2.5">
          <View className="flex-row items-center">
            <View className="mr-1 h-1.5 w-1.5 rounded-full bg-secondary" />
            <Text className="text-[10px] font-bold text-secondary">Applications open</Text>
          </View>
          <Text className="text-[11px] font-bold text-black">from ₱1,500</Text>
        </View>
      </View>
    </View>
  );
}
