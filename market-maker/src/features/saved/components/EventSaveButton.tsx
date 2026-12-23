import { Heart } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { useEventBookmarks } from '@/features/session/hooks/useEventBookmarks';

export function EventSaveButton({ eventId }: { eventId: string }) {
  const { savedIds, toggleSaved } = useEventBookmarks();
  const saved = savedIds.includes(eventId);
  return (
    <Pressable
      onPress={() => toggleSaved(eventId)}
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      className="min-h-12 flex-row items-center justify-center gap-2 rounded-full border border-line bg-white px-5"
    >
      <AppIcon
        icon={Heart}
        color={saved ? colors.rose : colors.black}
        fill={saved ? colors.rose : 'none'}
      />
      <Text className="text-sm font-bold text-black">
        {saved ? 'Remove from saved' : 'Save market'}
      </Text>
    </Pressable>
  );
}
