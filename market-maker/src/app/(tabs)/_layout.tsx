import { Tabs } from 'expo-router';
import { CalendarDays, Heart, House, LogIn, UserRound } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { mockSessionEnabled } from '@/features/session/mockMode';
import { useSessionStore } from '@/features/session/stores/sessionStore';

export default function WorkspaceTabs() {
  const signedIn = useSessionStore((state) => state.hasHydrated && state.accountId !== null);

  const isMerchant = useSessionStore((state) => state.workspace === 'merchant');

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.black,
        tabBarInactiveTintColor: colors.secondary,
        tabBarStyle: { backgroundColor: colors.paper, borderTopColor: colors.line },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discover',
          tabBarIcon: ({ focused, size }) => (
            <AppIcon icon={House} color={focused ? colors.black : colors.secondary} size={size} />
          ),
        }}
      />
      <Tabs.Protected guard={mockSessionEnabled && !signedIn}>
        <Tabs.Screen
          name="sign-in-entry"
          options={{
            title: 'Sign in',
            tabBarIcon: ({ focused, size }) => (
              <AppIcon icon={LogIn} color={focused ? colors.black : colors.secondary} size={size} />
            ),
          }}
        />
      </Tabs.Protected>
      <Tabs.Protected guard={mockSessionEnabled && signedIn}>
        <Tabs.Screen
          name="saved"
          options={{
            title: 'Saved',
            tabBarIcon: ({ size, focused }) => (
              <AppIcon
                icon={Heart}
                color={focused ? colors.rose : colors.secondary}
                fill={focused ? colors.rose : 'none'}
                size={size}
              />
            ),
          }}
        />
      </Tabs.Protected>
      <Tabs.Protected guard={mockSessionEnabled && signedIn && isMerchant}>
        <Tabs.Screen
          name="my-events"
          options={{
            title: 'My Events',
            tabBarIcon: ({ focused, size }) => (
              <AppIcon
                icon={CalendarDays}
                color={focused ? colors.black : colors.secondary}
                size={size}
              />
            ),
          }}
        />
      </Tabs.Protected>
      <Tabs.Protected guard={mockSessionEnabled && signedIn}>
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ focused, size }) => (
              <AppIcon
                icon={UserRound}
                color={focused ? colors.black : colors.secondary}
                size={size}
              />
            ),
          }}
        />
      </Tabs.Protected>
    </Tabs>
  );
}
