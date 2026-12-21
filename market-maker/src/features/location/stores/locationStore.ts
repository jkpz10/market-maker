import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { defaultSelectedLocation } from '../data/locationCatalog';
import type { SelectedLocation } from '../types';

type LocationStore = {
  selectedLocation: SelectedLocation;
  initialLocationResolved: boolean;
  hasHydrated: boolean;
  setSelectedLocation: (location: SelectedLocation) => void;
  setInitialLocationResolved: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

export const useLocationStore = create<LocationStore>()(
  persist(
    (set) => ({
      selectedLocation: defaultSelectedLocation,
      initialLocationResolved: false,
      hasHydrated: false,
      setSelectedLocation: (selectedLocation) =>
        set({ selectedLocation, initialLocationResolved: true }),
      setInitialLocationResolved: () => set({ initialLocationResolved: true }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'market-maker-location-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ selectedLocation, initialLocationResolved }) => ({
        selectedLocation,
        initialLocationResolved,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
