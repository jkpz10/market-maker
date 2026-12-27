import { Tabs } from 'expo-router';
import { Bell, CalendarDays, LayoutDashboard, UserRound } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { mockSessionEnabled } from '@/features/session/mockMode';
import {
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';

export default function OrganizerTabs() {
  const eligible = useSessionStore(selectIsOrganizerWorkspace);
  if (!mockSessionEnabled || !eligible) return null;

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
          title: 'Dashboard',
          tabBarIcon: ({ focused, size }) => (
            <AppIcon
              icon={LayoutDashboard}
              color={focused ? colors.black : colors.secondary}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Events',
          tabBarIcon: ({ focused, size }) => (
            <AppIcon
              icon={CalendarDays}
              color={focused ? colors.black : colors.secondary}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="updates"
        options={{
          title: 'Updates',
          tabBarIcon: ({ focused, size }) => (
            <AppIcon icon={Bell} color={focused ? colors.black : colors.secondary} size={size} />
          ),
        }}
      />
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
    </Tabs>
  );
}
