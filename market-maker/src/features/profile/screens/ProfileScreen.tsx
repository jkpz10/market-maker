import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import {
  ArrowRight,
  Check,
  CircleHelp,
  LogOut,
  ShieldCheck,
  Store,
  Trash2,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { cn } from '@/lib/cn';
import {
  selectCurrentAccount,
  selectCurrentBusiness,
  useSessionStore,
} from '@/features/session/stores/sessionStore';

function ProfileAction({
  title,
  icon,
  onPress,
  danger = false,
}: {
  title: string;
  icon: LucideIcon;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="min-h-14 flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2"
    >
      <AppIcon icon={icon} color={danger ? colors.rose : colors.secondary} />
      <Text className="flex-1 text-sm font-semibold text-black">{title}</Text>
      <AppIcon icon={ArrowRight} size={17} />
    </Pressable>
  );
}

function WorkspaceRow({
  title,
  selected,
  onPress,
}: {
  title: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn('min-h-14 flex-row items-center gap-3 px-4 py-3', selected && 'bg-[#EAF2FA]')}
    >
      <Text className="flex-1 text-sm font-semibold text-black">{title}</Text>
      {selected ? (
        <View className="h-6 w-6 items-center justify-center rounded-full bg-[#4D7499]">
          <AppIcon icon={Check} size={15} color={colors.paper} strokeWidth={2.5} />
        </View>
      ) : (
        <Text className="text-xs text-secondary">Switch</Text>
      )}
    </Pressable>
  );
}

export function ProfileScreen() {
  const account = useSessionStore(selectCurrentAccount);
  const business = useSessionStore(selectCurrentBusiness);
  const signOut = useSessionStore((state) => state.signOut);
  const deleteMockAccount = useSessionStore((state) => state.deleteMockAccount);
  const workspace = useSessionStore((state) => state.workspace);
  const setWorkspace = useSessionStore((state) => state.setWorkspace);
  if (!account) return null;

  function goToDiscover() {
    if (workspace !== 'organizer') router.navigate('/');
  }
  function confirmDelete() {
    Alert.alert(
      'Delete mock account?',
      'This will remove this fictional account’s local bookmarks and business setup. You can cancel and keep your data.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete account',
          style: 'destructive',
          onPress: () => {
            deleteMockAccount();
            goToDiscover();
          },
        },
      ],
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="gap-5 px-[22px] pb-8 pt-4"
      >
        <Text
          accessibilityRole="header"
          className="text-[30px] font-bold tracking-tight text-black"
        >
          Profile
        </Text>
        <View className="flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-[#F0E7EA]">
            <Text className="text-lg font-bold text-black">{account.initials}</Text>
          </View>
          <View className="flex-1">
            <Text selectable className="text-lg font-bold text-black">
              {account.name}
            </Text>
            <Text className="mt-1 text-xs text-secondary">
              Mock account ·{' '}
              {workspace === 'merchant'
                ? 'Merchant'
                : workspace === 'organizer'
                  ? 'Organizer'
                  : 'Attendee'}
            </Text>
          </View>
        </View>
        <View className="gap-2">
          <Text className="text-base font-bold text-black">Workspaces</Text>
          <View className="overflow-hidden rounded-2xl border border-line bg-white">
            <WorkspaceRow
              title="Personal"
              selected={workspace === 'attendee'}
              onPress={() => setWorkspace('attendee')}
            />
            {account.organizer && (
              <>
                <View className="h-px bg-line" />
                <WorkspaceRow
                  title={`${account.organizer.name} (Organizer)`}
                  selected={workspace === 'organizer'}
                  onPress={() => setWorkspace('organizer')}
                />
              </>
            )}
            {business ? (
              <>
                <View className="h-px bg-line" />
                <WorkspaceRow
                  title={business.name}
                  selected={workspace === 'merchant'}
                  onPress={() => setWorkspace('merchant')}
                />
              </>
            ) : (
              <>
                <View className="h-px bg-line" />
                <Pressable
                  onPress={() => router.push('/business-setup')}
                  accessibilityRole="button"
                  className="min-h-14 flex-row items-center gap-3 px-4 py-3"
                >
                  <AppIcon icon={Store} />
                  <Text className="flex-1 text-sm font-semibold text-black">
                    Set up merchant business
                  </Text>
                  <AppIcon icon={ArrowRight} size={17} />
                </Pressable>
              </>
            )}
          </View>
        </View>
        <View className="gap-2">
          <Text className="text-base font-bold text-black">Account settings</Text>
          <ProfileAction
            icon={ShieldCheck}
            title="Privacy"
            onPress={() =>
              Alert.alert(
                'Privacy',
                'This preview uses fictional account details and local settings; no real permits or payments are collected.',
              )
            }
          />
          <ProfileAction
            icon={CircleHelp}
            title="Support"
            onPress={() =>
              Alert.alert(
                'Support',
                'Support requests will be available when account services are connected.',
              )
            }
          />
          <ProfileAction icon={Trash2} title="Delete account" danger onPress={confirmDelete} />
          <ProfileAction
            icon={LogOut}
            title="Sign out"
            onPress={() => {
              signOut();
              goToDiscover();
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
