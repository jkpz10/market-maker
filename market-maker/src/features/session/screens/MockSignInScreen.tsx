import { useCallback } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { ArrowRight, X } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { mockAccounts, useSessionStore } from '../stores/sessionStore';
import type { MockAccountId, PendingAction } from '../types';

type Props = { modal?: boolean; onSignedIn?: (action: PendingAction | null) => boolean };

export function MockSignInScreen({ modal = false, onSignedIn }: Props) {
  const pendingAction = useSessionStore((state) => state.pendingAction);
  const signIn = useSessionStore((state) => state.signIn);
  const cancelPendingAction = useSessionStore((state) => state.cancelPendingAction);

  useFocusEffect(
    useCallback(() => {
      const focusedAction = useSessionStore.getState().pendingAction;
      return () => {
        if (focusedAction && useSessionStore.getState().pendingAction === focusedAction)
          cancelPendingAction();
      };
    }, [cancelPendingAction]),
  );

  function goBack() {
    if (modal && router.canGoBack()) router.back();
    else router.navigate('/');
  }

  function chooseAccount(accountId: MockAccountId) {
    const action = signIn(accountId);
    // The root navigator removes attendee routes when entering the organizer workspace.
    if (useSessionStore.getState().workspace === 'organizer') return;
    if (!onSignedIn?.(action)) goBack();
  }

  return (
    <SafeAreaView edges={modal ? undefined : ['top', 'left', 'right']} className="flex-1 bg-canvas">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="px-[22px] pb-8 pt-4"
      >
        <View className="mb-8 flex-row items-center justify-between">
          <Text
            accessibilityRole="header"
            className="text-[30px] font-bold tracking-tight text-black"
          >
            Sign in
          </Text>
          <Pressable
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Cancel sign-in"
            className="min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white"
          >
            <AppIcon icon={X} color={colors.black} />
          </Pressable>
        </View>
        <Text className="text-lg font-semibold text-black">
          {pendingAction?.type === 'save'
            ? 'Save your next market'
            : pendingAction?.type === 'apply'
              ? 'Join a market'
              : 'Welcome to Market Maker'}
        </Text>
        <Text className="mt-2 text-sm leading-5 text-secondary">
          Choose a fictional account to preview the app. No credentials are required.
        </Text>
        <View className="mt-6 gap-3">
          {mockAccounts.map((account) => (
            <Pressable
              key={account.id}
              onPress={() => chooseAccount(account.id)}
              accessibilityRole="button"
              accessibilityLabel={`Sign in as ${account.name}`}
              className="min-h-20 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
            >
              <View className="h-12 w-12 items-center justify-center rounded-full bg-[#F0E7EA]">
                <Text className="text-base font-bold text-black">{account.initials}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-bold text-black">{account.name}</Text>
                <Text className="mt-1 text-xs text-secondary">
                  {account.organizer
                    ? account.organizer.verification === 'verified'
                      ? 'Personal + verified organizer account'
                      : 'Personal + pending organizer account'
                    : account.id === 'dual-role'
                      ? 'Personal + merchant account'
                      : 'Personal account'}
                </Text>
              </View>
              <AppIcon icon={ArrowRight} color={colors.black} />
            </Pressable>
          ))}
        </View>
        <Pressable
          onPress={goBack}
          accessibilityRole="button"
          className="mt-5 min-h-11 items-center justify-center rounded-full border border-line bg-white px-4"
        >
          <Text className="text-sm font-semibold text-black">Continue browsing</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
