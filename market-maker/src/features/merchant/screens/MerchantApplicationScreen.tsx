import { tz } from '@date-fns/tz';
import { format } from 'date-fns';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ArrowLeft, CalendarDays, ClipboardList, MapPin, Store } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { MarketEvent } from '@/features/events/types';
import type { MerchantApplication } from '../services/applications';

type Props = {
  event: MarketEvent;
  business: { name: string; category: string };
  application?: MerchantApplication;
  intake: 'open' | 'waitlist' | 'closed';
  onBack: () => void;
};

export function MerchantApplicationScreen({ event, business, application, intake, onBack }: Props) {
  const isClosed = !application && intake === 'closed';
  const eventTimeZone = { in: tz(event.timeZone) };
  const dateTimePattern = 'MMM d, yyyy, h:mm a';
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-[22px] pb-7 pt-3"
      >
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-11 w-11 items-center justify-center rounded-full bg-white"
          >
            <AppIcon icon={ArrowLeft} color={colors.black} />
          </Pressable>
          <Text className="flex-1 text-[23px] font-bold tracking-tight text-black">
            {application ? 'Application status' : 'Application preview'}
          </Text>
        </View>
        <View className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <View
            className="h-20 items-center justify-center"
            style={{ backgroundColor: event.accent }}
          >
            <AppIcon icon={CalendarDays} size={32} color={colors.black} />
          </View>
          <View className="p-4">
            <Text className="text-xl font-bold text-black">{event.title}</Text>
            <Text className="mt-1 text-sm text-secondary">{event.organizer}</Text>
            <View className="mt-4 flex-row items-center gap-2">
              <AppIcon icon={MapPin} size={16} />
              <Text className="flex-1 text-sm text-secondary" selectable>
                {[event.place, event.venueAddress, event.city].filter(Boolean).join(', ')}
              </Text>
            </View>
            <View className="mt-2 flex-row items-start gap-2">
              <AppIcon icon={CalendarDays} size={16} />
              <View className="flex-1">
                <Text className="text-sm text-secondary" selectable>
                  {format(event.startAt, dateTimePattern, eventTimeZone)}
                </Text>
                <Text className="text-sm text-secondary" selectable>
                  to {format(event.endAt, dateTimePattern, eventTimeZone)}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View className="mt-5 gap-3 rounded-2xl border border-line bg-white p-4">
          <View className="flex-row items-center gap-2">
            <AppIcon icon={Store} size={19} color={colors.black} />
            <Text className="text-base font-bold text-black">Business profile</Text>
          </View>
          <Text className="text-sm font-semibold text-black" selectable>
            {business.name}
          </Text>
          <Text className="text-sm text-secondary" selectable>
            {business.category}
          </Text>
        </View>
        <View className="mt-5 rounded-2xl border border-line bg-white p-4">
          <View className="flex-row items-center gap-2">
            <AppIcon icon={ClipboardList} size={19} color={colors.black} />
            <Text className="text-base font-bold text-black">
              {application ? 'Your application' : 'Opportunity'}
            </Text>
          </View>
          {application ? (
            <>
              <Text className="mt-3 self-start rounded-full bg-canvas px-3 py-1.5 text-xs font-bold text-black">
                {application.status}
              </Text>
              <Text className="mt-4 text-sm font-bold text-black">Next step</Text>
              <Text className="mt-1 text-sm leading-5 text-secondary" selectable>
                {application.nextStep}
              </Text>
            </>
          ) : (
            <>
              <View className="mt-4 flex-row items-center justify-between gap-3">
                <Text className="text-sm text-secondary">Stall fee</Text>
                <Text className="text-sm font-bold text-black" selectable>
                  {event.fee}
                </Text>
              </View>
              <Text className="mt-3 text-sm text-secondary">Accepted categories</Text>
              <Text className="mt-1 text-sm font-semibold text-black">
                {event.categories.join(' · ')}
              </Text>
              <Text className="mt-3 text-sm font-bold text-black">
                {isClosed
                  ? 'Registration closed'
                  : intake === 'waitlist'
                    ? 'Waitlist available'
                    : 'Applications open'}
              </Text>
              <Text className="mt-2 text-sm leading-5 text-secondary" selectable>
                {isClosed
                  ? 'This market is no longer accepting applications.'
                  : 'Review this opportunity. Submission, stall choice and required permits will be available in a future sprint.'}
              </Text>
            </>
          )}
        </View>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          className="mt-6 min-h-12 items-center justify-center rounded-xl bg-black"
        >
          <Text className="text-sm font-bold text-white">{application ? 'Back' : 'Done'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
