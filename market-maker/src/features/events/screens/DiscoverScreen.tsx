import { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Pressable,
  RefreshControl,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowRight,
  CalendarDays,
  Heart,
  House,
  MapPin,
  Search,
  UserRound,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { LucideIcon } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { EventCard } from '../components/EventCard';
import { FeaturedEventCard } from '../components/FeaturedEventCard';
import { useDiscoverEvents } from '../hooks/useDiscoverEvents';

const tabs = [
  { label: 'Discover', icon: House },
  { label: 'Saved', icon: Heart },
  { label: 'My events', icon: CalendarDays },
  { label: 'Profile', icon: UserRound },
] satisfies readonly { label: string; icon: LucideIcon }[];

type TabLabel = (typeof tabs)[number]['label'];

export function DiscoverScreen() {
  const {
    currentEvents,
    featuredEvents,
    visibleEvents,
    upcomingEvents,
    saved,
    toggleSaved,
    feedState,
    isRefreshing,
    hasMore,
    loadMore,
    retry,
    refresh,
    selectedLocation,
  } = useDiscoverEvents();
  const [activeTab, setActiveTab] = useState<TabLabel>('Discover');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  function submitSearch() {
    const query = searchQuery.trim();
    if (!query) return;
    searchInputRef.current?.blur();
    Keyboard.dismiss();
    router.push({ pathname: '/search', params: { query } });
  }

  const listHeader = (
    <View className="px-[22px] pt-3">
      <View className="flex-row items-start justify-between">
        <View>
          <Text className="text-[10px] font-bold tracking-widest text-secondary">
            LOCAL POP-UPS · {selectedLocation.city.toLocaleUpperCase()}
          </Text>
          <Text className="mt-2.5 text-[33px] font-bold leading-[37px] tracking-tight text-black">
            Find your next{'\n'}pop-up.
          </Text>
        </View>
        <Pressable
          className="h-[42px] w-[42px] items-center justify-center rounded-full border border-line bg-[#F0E7EA]"
          accessibilityRole="button"
          accessibilityLabel="Open your profile"
        >
          <Text className="text-[13px] font-bold text-black">JZ</Text>
        </Pressable>
      </View>
      <View className="mb-[22px] mt-3.5 flex-row items-center">
        <View className="mr-1.5">
          <AppIcon icon={MapPin} size={16} />
        </View>
        <Text className="text-[13px] font-medium text-secondary">
          {selectedLocation.city}, {selectedLocation.country}
        </Text>
        <Pressable
          onPress={() => router.push('/location')}
          className="ml-2 min-h-11 justify-center"
          accessibilityRole="button"
          accessibilityLabel="Change city"
        >
          <Text className="text-xs font-bold text-black">Change</Text>
        </Pressable>
      </View>
      <View className="h-[52px] flex-row items-center rounded-[15px] border border-line bg-white pl-4 pr-2">
        <View className="mr-2">
          <AppIcon icon={Search} size={19} />
        </View>
        <TextInput
          ref={searchInputRef}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={submitSearch}
          placeholder="Events, organizers, locations"
          placeholderTextColor={colors.muted}
          className="h-full flex-1 text-[13px] text-black"
          returnKeyType="search"
          accessibilityLabel="Search events, organizers, or locations"
        />
        <Pressable
          onPress={submitSearch}
          className="min-h-11 min-w-11 items-center justify-center"
          accessibilityRole="button"
          accessibilityLabel="Submit search"
        >
          <AppIcon icon={ArrowRight} size={19} color={colors.black} />
        </Pressable>
      </View>
      {currentEvents.length > 0 && (
        <View className="mt-[27px]">
          <Text className="text-lg font-bold tracking-tight text-black">Current Events</Text>
          <FlatList
            horizontal
            data={currentEvents}
            keyExtractor={(event) => event.id}
            renderItem={({ item }) => (
              <FeaturedEventCard
                event={item}
                saved={saved.includes(item.id)}
                onToggleSaved={() => toggleSaved(item.id)}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="pb-1 pt-3.5"
          />
        </View>
      )}
      {featuredEvents.length > 0 && (
        <View className="mt-[27px]">
          <Text className="text-lg font-bold tracking-tight text-black">Featured this week</Text>
          <FlatList
            horizontal
            data={featuredEvents}
            keyExtractor={(event) => event.id}
            renderItem={({ item }) => (
              <FeaturedEventCard
                event={item}
                saved={saved.includes(item.id)}
                onToggleSaved={() => toggleSaved(item.id)}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="pb-1 pt-3.5"
          />
        </View>
      )}
      <View className="mb-3 mt-7 flex-row items-center justify-between">
        <View>
          <Text className="text-lg font-bold tracking-tight text-black">Coming up</Text>
          <Text className="mt-1 text-xs text-secondary">
            {upcomingEvents.length} markets to explore
          </Text>
        </View>
        <Text className="text-xs font-semibold text-secondary">Soonest first</Text>
      </View>
    </View>
  );

  const tabBar = (
    <View className="flex-row justify-around border-t border-line bg-white pb-2 pt-2">
      {tabs.map(({ label, icon }) => {
        const active = label === activeTab;
        return (
          <Pressable
            key={label}
            onPress={() => setActiveTab(label)}
            className="min-h-11 min-w-[65px] items-center justify-center px-1.5"
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <View className="h-[23px] justify-center">
              <AppIcon
                icon={icon}
                size={19}
                color={active ? colors.black : colors.muted}
                fill={label === 'Saved' && active ? colors.rose : 'none'}
              />
            </View>
            <Text
              className={`text-[9px] font-semibold ${active ? 'font-extrabold text-black' : 'text-muted'}`}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  if (feedState === 'loading' && upcomingEvents.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-canvas">
        <StatusBar barStyle="dark-content" />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.secondary} />
          <Text className="mt-3 text-sm text-secondary">Finding local pop-ups…</Text>
        </View>
        {tabBar}
      </SafeAreaView>
    );
  }

  if (feedState === 'error' && upcomingEvents.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-canvas">
        <StatusBar barStyle="dark-content" />
        {listHeader}
        <View className="mx-[22px] flex-1 items-center justify-center rounded-2xl border border-line bg-white p-6">
          <Text className="text-[15px] font-bold text-black">Couldn’t load markets</Text>
          <Text className="mt-1 text-center text-xs text-secondary">
            Check your connection and try again.
          </Text>
          <Pressable
            onPress={retry}
            className="mt-4 min-h-11 justify-center rounded-full bg-black px-5"
            accessibilityRole="button"
          >
            <Text className="text-xs font-bold text-white">Try again</Text>
          </Pressable>
        </View>
        {tabBar}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={visibleEvents}
        keyExtractor={(event) => event.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <View className="px-[22px]">
            <EventCard
              event={item}
              saved={saved.includes(item.id)}
              onToggleSaved={() => toggleSaved(item.id)}
            />
          </View>
        )}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <View className="mx-[22px] items-center rounded-2xl border border-line bg-white p-6">
            <Text className="text-[15px] font-bold text-black">No upcoming markets yet</Text>
            <Text className="mt-1 text-center text-xs text-secondary">
              Check back soon for local pop-ups and new merchant opportunities.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View className="items-center px-[22px] pb-5 pt-2">
            {feedState === 'error' ? (
              <Pressable onPress={retry} className="min-h-11 justify-center">
                <Text className="text-rose-700 text-xs font-bold">
                  Couldn’t load more markets · Try again
                </Text>
              </Pressable>
            ) : hasMore ? (
              <ActivityIndicator color={colors.secondary} />
            ) : upcomingEvents.length > 0 ? (
              <Text className="text-[10px] font-medium text-muted">You’re all caught up</Text>
            ) : null}
          </View>
        }
        contentContainerClassName="pb-2"
        showsVerticalScrollIndicator={false}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.secondary}
          />
        }
      />
      {tabBar}
    </SafeAreaView>
  );
}
