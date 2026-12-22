import { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ArrowLeft, Check, Store } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import type { BusinessCategory } from '@/features/session/types';

const categories = ['Food', 'Drinks', 'Non-food', 'Supplier', 'Catering'] as const;

type Props = {
  business?: { name: string; category: BusinessCategory } | null;
  onComplete: (name: string, category: BusinessCategory) => void;
  onCancel: () => void;
};

export function BusinessSetupScreen({ business, onComplete, onCancel }: Props) {
  const [name, setName] = useState(business?.name ?? '');
  const [category, setCategory] = useState<BusinessCategory>(business?.category ?? 'Food');
  const canContinue = name.trim().length > 0;

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="automatic"
          contentContainerClassName="px-[22px] pb-8 pt-3"
        >
          <Pressable
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="Cancel business setup"
            className="h-11 w-11 items-center justify-center rounded-full bg-white"
          >
            <AppIcon icon={ArrowLeft} color={colors.black} />
          </Pressable>
          <View className="mt-6 h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white">
            <AppIcon icon={Store} size={26} color={colors.black} />
          </View>
          <Text className="mt-5 text-[28px] font-bold tracking-tight text-black">
            {business ? 'Your business' : 'Set up your business'}
          </Text>
          <Text className="mt-2 text-sm leading-5 text-secondary">
            {business
              ? 'Continue with your business workspace.'
              : 'Create a mock merchant, supplier or catering profile to preview applications.'}
          </Text>
          <Text className="mb-2 mt-7 text-sm font-bold text-black">Business name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            editable={!business}
            accessibilityLabel="Business name"
            placeholder="e.g. River Coffee Cart"
            placeholderTextColor={colors.muted}
            autoCapitalize="words"
            maxLength={80}
            className="min-h-12 rounded-xl border border-line bg-white px-4 text-sm text-black"
          />
          <Text className="mb-2 mt-6 text-sm font-bold text-black">Business category</Text>
          <View className="flex-row flex-wrap gap-2">
            {categories.map((item) => (
              <Pressable
                key={item}
                disabled={Boolean(business)}
                onPress={() => setCategory(item)}
                accessibilityRole="button"
                accessibilityState={{ selected: category === item, disabled: Boolean(business) }}
                className={`min-h-11 flex-row items-center gap-2 rounded-full border px-4 ${category === item ? 'border-black bg-black' : 'border-line bg-white'}`}
              >
                {category === item && <AppIcon icon={Check} size={14} color={colors.paper} />}
                <Text
                  className={`text-sm font-semibold ${category === item ? 'text-white' : 'text-black'}`}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            onPress={() => {
              Keyboard.dismiss();
              onComplete(name.trim(), category);
            }}
            disabled={!canContinue}
            accessibilityRole="button"
            accessibilityState={{ disabled: !canContinue }}
            className={`mt-8 min-h-12 items-center justify-center rounded-xl ${canContinue ? 'bg-black' : 'bg-line'}`}
          >
            <Text className="text-sm font-bold text-white">Continue as merchant</Text>
          </Pressable>
          <Pressable
            onPress={onCancel}
            accessibilityRole="button"
            className="mt-3 min-h-11 items-center justify-center"
          >
            <Text className="text-sm font-semibold text-secondary">Cancel</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
