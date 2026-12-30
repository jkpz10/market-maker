import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import type { DashboardState } from '../data/dashboard-request';

export function DashboardLoadState({ state, retry }: { state: DashboardState; retry: () => void }) {
  if (state.status === 'success') return null;

  return (
    <View className="gap-3 rounded-2xl border border-line bg-white p-4">
      {state.status === 'loading' ? (
        <View className="flex-row items-center gap-3" accessibilityRole="progressbar">
          <ActivityIndicator />
          <Text className="text-sm text-secondary">Loading event details…</Text>
        </View>
      ) : (
        <>
          <Text accessibilityRole="alert" className="font-bold text-black">
            Could not load this event
          </Text>
          <Text className="text-sm text-secondary">Try loading the event details again.</Text>
          <Pressable accessibilityRole="button" onPress={retry} className="min-h-11 justify-center">
            <Text className="font-semibold text-black">Retry</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}
