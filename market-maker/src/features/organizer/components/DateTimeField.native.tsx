import { useState } from 'react';
import { Modal, Platform, Pressable, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { tz, TZDate } from '@date-fns/tz';
import { format, isValid } from 'date-fns';
import { CalendarDays, Clock } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { DateTimeFieldProps } from './DateTimeField';

export function DateTimeField({
  label,
  mode,
  value,
  onChange,
  timeZone,
  error,
}: DateTimeFieldProps) {
  const [pending, setPending] = useState<Date | null>(null);
  const zone = { in: tz(timeZone) };
  const pattern = mode === 'date' ? 'yyyy-MM-dd' : 'HH:mm';
  const today = format(new Date(), 'yyyy-MM-dd', zone);
  const dateText = mode === 'date' ? value || today : today;
  const timeText = mode === 'time' ? value || '09:00' : '12:00';
  const [year, month, day] = dateText.split('-').map(Number);
  const [hour, minute] = timeText.split(':').map(Number);
  const parsed = new TZDate(year, month - 1, day, hour, minute, timeZone);
  const pickerValue = isValid(parsed) ? new Date(parsed.getTime()) : new Date();
  const commit = (date: Date) => onChange(format(date, pattern, zone));

  const open = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: pickerValue,
        mode,
        timeZoneName: timeZone,
        is24Hour: true,
        onValueChange: (_, date) => commit(date),
      });
    } else {
      setPending(pickerValue);
    }
  };

  return (
    <View className="gap-1.5">
      <Text className="text-sm font-semibold text-black">{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text: value || 'Not selected' }}
        onPress={open}
        className={`min-h-12 flex-row items-center justify-between rounded-xl border bg-white px-3 py-3 ${error ? 'border-red-600' : 'border-line'}`}
      >
        <Text className={value ? 'text-base text-black' : 'text-base text-muted'}>
          {value
            ? format(pickerValue, mode === 'date' ? 'MMM d, yyyy' : 'HH:mm', zone)
            : mode === 'date'
              ? 'Select date'
              : 'Select time'}
        </Text>
        <AppIcon icon={mode === 'date' ? CalendarDays : Clock} color={colors.secondary} size={19} />
      </Pressable>
      {!!error && (
        <Text accessibilityLiveRegion="polite" className="text-sm text-red-700">
          {error}
        </Text>
      )}
      {pending && (
        <Modal transparent animationType="fade" onRequestClose={() => setPending(null)}>
          <View className="flex-1 items-center justify-center bg-black/40 px-5">
            <View className="w-full max-w-sm rounded-2xl bg-white p-4">
              <Text className="mb-3 text-lg font-bold text-black">{label}</Text>
              <DateTimePicker
                value={pending}
                mode={mode}
                display={mode === 'date' ? 'inline' : 'spinner'}
                timeZoneName={timeZone}
                locale={mode === 'time' ? 'en-GB' : undefined}
                themeVariant="light"
                onValueChange={(_, date) => setPending(date)}
              />
              <View className="mt-3 flex-row justify-end gap-4">
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setPending(null)}
                  className="min-h-11 justify-center px-3"
                >
                  <Text className="font-semibold text-secondary">Cancel</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    commit(pending);
                    setPending(null);
                  }}
                  className="min-h-11 justify-center rounded-xl bg-black px-5"
                >
                  <Text className="font-semibold text-white">Done</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}
