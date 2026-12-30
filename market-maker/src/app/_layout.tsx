import '../../global.css';

import { Stack, useSegments } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '@/constants/theme';
import { mockSessionEnabled } from '@/features/session/mockMode';
import {
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useInitialLocation } from '@/features/location/hooks/useInitialLocation';

export default function RootLayout() {
  useInitialLocation();
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const signedIn = useSessionStore((state) => state.accountId !== null);
  const organizerWorkspace = useSessionStore(selectIsOrganizerWorkspace);
  const isOrganizer = mockSessionEnabled && signedIn && organizerWorkspace;
  const isMerchant = useSessionStore((state) => state.workspace === 'merchant');
  const segments = useSegments();
  const stayOnProfile = signedIn && segments.at(-1) === 'profile';

  return (
    <SafeAreaProvider>
      {!hasHydrated ? (
        <View className="flex-1 items-center justify-center bg-canvas">
          <ActivityIndicator color={colors.secondary} accessibilityLabel="Restoring session" />
        </View>
      ) : (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected
            guard={!isOrganizer}
            redirectTo={
              stayOnProfile ? { name: 'organizer', params: { screen: 'profile' } } : 'organizer'
            }
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="search" />
            <Stack.Screen name="events/[id]" />
            <Stack.Screen
              name="location"
              options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
            />
            <Stack.Protected guard={mockSessionEnabled}>
              <Stack.Screen name="sign-in" options={{ presentation: 'modal' }} />
            </Stack.Protected>
          </Stack.Protected>
          <Stack.Protected
            guard={isOrganizer}
            redirectTo={
              stayOnProfile ? { name: '(tabs)', params: { screen: 'profile' } } : '(tabs)'
            }
          >
            <Stack.Screen name="organizer" />
          </Stack.Protected>
          <Stack.Protected guard={mockSessionEnabled && signedIn}>
            <Stack.Screen name="business-setup" options={{ presentation: 'modal' }} />
          </Stack.Protected>
          <Stack.Protected guard={mockSessionEnabled && signedIn && isMerchant}>
            <Stack.Screen name="applications/[id]" />
            <Stack.Screen name="application-preview/[id]" />
          </Stack.Protected>
        </Stack>
      )}
    </SafeAreaProvider>
  );
}
