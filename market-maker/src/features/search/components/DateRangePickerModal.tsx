import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { X } from 'lucide-react-native';
import type { MarkedDates } from 'react-native-calendars/src/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';
import { AppIcon } from '@/components/ui/AppIcon';
import { createPresetRange, getDateKeyInTimeZone, getMarkedRangeDays } from '../services/dateRange';
import type { SearchDatePreset, SearchDateRange } from '../types';

const presets: readonly SearchDatePreset[] = ['Today', 'Tomorrow', 'This weekend', 'Next 7 days'];

type Props = {
  visible: boolean;
  initialRange: SearchDateRange | null;
  initialPreset: SearchDatePreset | null;
  timeZone: string;
  onClose: () => void;
  onApply: (range: SearchDateRange, preset: SearchDatePreset | null) => void;
  onClear: () => void;
};

export function DateRangePickerModal({
  visible,
  initialRange,
  initialPreset,
  timeZone,
  onClose,
  onApply,
  onClear,
}: Props) {
  const [draftRange, setDraftRange] = useState<SearchDateRange | null>(initialRange);
  const [draftPreset, setDraftPreset] = useState<SearchDatePreset | null>(initialPreset);
  const [selectingEndDate, setSelectingEndDate] = useState(false);
  const today = getDateKeyInTimeZone(new Date(), timeZone);
  const markedDates = useMemo<MarkedDates>(() => {
    const days = getMarkedRangeDays(draftRange);
    const markings: MarkedDates = {};
    days.forEach((day, index) => {
      markings[day] = {
        startingDay: index === 0,
        endingDay: index === days.length - 1,
        color: index === 0 || index === days.length - 1 ? colors.rose : '#F3E8EB',
        textColor: colors.black,
      };
    });
    return markings;
  }, [draftRange]);

  function chooseDate(date: string) {
    setDraftPreset(null);
    if (!selectingEndDate || !draftRange) {
      setDraftRange({ startDate: date, endDate: date });
      setSelectingEndDate(true);
      return;
    }
    if (date < draftRange.startDate) {
      setDraftRange({ startDate: date, endDate: date });
      setSelectingEndDate(true);
      return;
    }
    setDraftRange({ startDate: draftRange.startDate, endDate: date });
    setSelectingEndDate(false);
  }

  function choosePreset(preset: SearchDatePreset) {
    setDraftRange(createPresetRange(preset, new Date(), timeZone));
    setDraftPreset(preset);
    setSelectingEndDate(false);
  }

  function applyRange() {
    if (!draftRange) return;
    onApply(draftRange, draftPreset);
  }

  function clearRange() {
    setDraftRange(null);
    setDraftPreset(null);
    setSelectingEndDate(false);
    onClear();
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-canvas">
        <View className="flex-row items-center justify-between px-6 pb-3 pt-5">
          <View>
            <Text className="text-[21px] font-bold text-black">Choose dates</Text>
            <Text className="mt-1 text-xs text-secondary">Dates use {timeZone} time.</Text>
          </View>
          <Pressable
            onPress={onClose}
            className="min-h-11 min-w-11 items-center justify-center rounded-full bg-white"
            accessibilityRole="button"
            accessibilityLabel="Close date picker"
          >
            <AppIcon icon={X} size={18} color={colors.black} />
          </Pressable>
        </View>

        <ScrollView className="flex-1" contentContainerClassName="px-[22px] pb-5">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-2 px-1 py-2"
          >
            {presets.map((preset) => {
              const selected = draftPreset === preset;
              return (
                <Pressable
                  key={preset}
                  onPress={() => choosePreset(preset)}
                  className={`min-h-11 justify-center rounded-full border px-4 ${selected ? 'border-black bg-black' : 'border-line bg-white'}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text
                    className={`text-xs font-semibold ${selected ? 'text-white' : 'text-secondary'}`}
                  >
                    {preset}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View className="mt-2 overflow-hidden rounded-2xl border border-line bg-white p-2">
            <Calendar
              current={draftRange?.startDate ?? today}
              minDate={today}
              markingType="period"
              markedDates={markedDates}
              onDayPress={(day) => chooseDate(day.dateString)}
              enableSwipeMonths
              theme={{
                calendarBackground: colors.paper,
                monthTextColor: colors.black,
                textMonthFontWeight: '700',
                textMonthFontSize: 16,
                textDayFontSize: 13,
                textDayHeaderFontSize: 11,
                dayTextColor: colors.black,
                textDisabledColor: colors.muted,
                todayTextColor: colors.black,
                arrowColor: colors.secondary,
                textDayFontFamily: 'System',
                textMonthFontFamily: 'System',
                textDayHeaderFontFamily: 'System',
              }}
              accessibilityLabel="Select a date range"
            />
          </View>
          <Text className="mt-3 px-1 text-xs leading-5 text-secondary">
            Tap a start date, then an end date. Apply after one tap to choose a single day.
          </Text>
        </ScrollView>

        <View className="flex-row items-center gap-3 border-t border-line bg-canvas px-5 pb-2 pt-3">
          <Pressable
            onPress={clearRange}
            className="min-h-[50px] min-w-24 items-center justify-center rounded-full border border-line bg-white px-5"
            accessibilityRole="button"
          >
            <Text className="text-sm font-bold text-black">Clear</Text>
          </Pressable>
          <Pressable
            onPress={applyRange}
            disabled={!draftRange}
            className={`min-h-[50px] flex-1 items-center justify-center rounded-full ${draftRange ? 'bg-black' : 'bg-[#BEBEBE]'}`}
            accessibilityRole="button"
            accessibilityState={{ disabled: !draftRange }}
          >
            <Text className="text-sm font-bold text-white">Apply dates</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}
