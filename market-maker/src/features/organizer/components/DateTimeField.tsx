import { Text, TextInput, View } from 'react-native';

export type DateTimeFieldProps = {
  label: string;
  mode: 'date' | 'time';
  value: string;
  onChange: (value: string) => void;
  timeZone: string;
  error?: string;
};

export function DateTimeField({ label, mode, value, onChange, error }: DateTimeFieldProps) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-semibold text-black">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={mode === 'date' ? 'YYYY-MM-DD' : 'HH:mm'}
        className="min-h-12 rounded-xl border border-line bg-white px-3 py-3 text-base text-black"
      />
      {!!error && <Text className="text-sm text-red-700">{error}</Text>}
    </View>
  );
}
