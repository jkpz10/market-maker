import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { locationCatalog } from '../data/locationCatalog';
import { LocationForm } from '../components/LocationForm';
import { useLocationStore } from '../stores/locationStore';
import type { SelectedLocation } from '../types';

export function LocationPickerScreen() {
  const selectedLocation = useLocationStore((state) => state.selectedLocation);
  const setSelectedLocation = useLocationStore((state) => state.setSelectedLocation);
  const [selection, setSelection] = useState<SelectedLocation | null>(selectedLocation);

  function confirmLocation() {
    if (!selection) return;
    setSelectedLocation(selection);
    router.back();
  }

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="flex-row items-center px-[22px] pb-3 pt-5">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 min-h-11 min-w-11 items-center justify-center rounded-full bg-white"
            accessibilityRole="button"
            accessibilityLabel="Cancel location selection"
          >
            <AppIcon icon={ArrowLeft} size={19} />
          </Pressable>
          <View className="flex-1">
            <Text className="text-[23px] font-bold tracking-tight text-black">Choose a city</Text>
            <Text className="mt-0.5 text-xs text-secondary">
              Select where you want to discover.
            </Text>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerClassName="px-[22px] pb-5"
          keyboardShouldPersistTaps="handled"
        >
          <LocationForm initialCityId={selectedLocation.cityId} onChange={setSelection} />
        </ScrollView>

        <View className="border-t border-line bg-canvas px-[22px] pb-2 pt-3">
          <Pressable
            onPress={confirmLocation}
            disabled={!selection}
            className={`min-h-[50px] items-center justify-center rounded-full ${selection ? 'bg-black' : 'bg-[#BEBEBE]'}`}
            accessibilityRole="button"
            accessibilityState={{
              disabled: !selection,
            }}
          >
            <Text className="text-sm font-bold text-white">
              {selection ? `Use ${selection.city}` : 'Choose a city to continue'}
            </Text>
          </Pressable>
          <Text className="mt-2 text-center text-[9px] text-muted">
            Location catalog: {locationCatalog.source.attribution}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
