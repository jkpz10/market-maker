import { FlatList, Pressable, Text, View } from 'react-native';
import { CalendarDays, ChevronRight, Store } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { MarketEvent } from '@/features/events/types';
import type { MerchantApplication } from '../services/applications';

type ApplicationItem = { application: MerchantApplication; event: MarketEvent | undefined };

type Props = {
  businessName: string;
  applications: ApplicationItem[];
  onOpenApplication: (id: string) => void;
  onDiscover: () => void;
};

export function MyEventsScreen({
  businessName,
  applications,
  onOpenApplication,
  onDiscover,
}: Props) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas">
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-[22px] pb-5 pt-4"
        data={applications}
        keyExtractor={({ application }) => application.id}
        ListHeaderComponent={
          <View className="mb-6">
            <View className="flex-row items-center gap-2">
              <AppIcon icon={Store} size={16} />
              <Text className="text-xs font-bold tracking-wider text-secondary">
                {businessName}
              </Text>
            </View>
            <Text className="mt-2 text-[30px] font-bold tracking-tight text-black">My Events</Text>
            <Text className="mt-2 text-sm text-secondary">
              Track your business applications and next steps.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View className="items-center rounded-2xl border border-line bg-white px-6 py-8">
            <AppIcon icon={CalendarDays} size={32} />
            <Text className="mt-4 text-base font-bold text-black">No applications yet</Text>
            <Text className="mt-2 text-center text-sm leading-5 text-secondary">
              Explore upcoming markets to preview a merchant opportunity.
            </Text>
            <Pressable
              onPress={onDiscover}
              accessibilityRole="button"
              className="mt-5 min-h-11 items-center justify-center rounded-xl bg-black px-5"
            >
              <Text className="text-sm font-bold text-white">Discover events</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item: { application, event } }) => (
          <Pressable
            onPress={() => onOpenApplication(application.id)}
            accessibilityRole="button"
            accessibilityLabel={`View application for ${event?.title ?? 'market'}`}
            className="mb-3 rounded-2xl border border-line bg-white p-4"
          >
            <View className="flex-row items-center gap-3">
              <View
                className="h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: event?.accent ?? colors.canvas }}
              >
                <AppIcon icon={CalendarDays} size={23} color={colors.black} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-black">
                  {event?.title ?? 'Market application'}
                </Text>
                <Text className="mt-1 text-xs text-secondary">
                  {event?.organizer ?? 'Organizer'}
                </Text>
              </View>
              <AppIcon icon={ChevronRight} />
            </View>
            <View className="mt-4 flex-row items-center justify-between gap-2 border-t border-line pt-3">
              <Text className="rounded-full bg-canvas px-3 py-1.5 text-xs font-bold text-black">
                {application.status}
              </Text>
              <Text className="min-w-0 flex-1 text-right text-xs text-secondary">
                {application.nextStep}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
