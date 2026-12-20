import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ArrowLeft, CalendarDays, MapPin, Search, SlidersHorizontal, X } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { EventCard } from '@/features/events/components/EventCard';
import type { EventCategory } from '@/features/events/types';
import { useLocationStore } from '@/features/location/stores/locationStore';
import { DateRangePickerModal } from '../components/DateRangePickerModal';
import { useSearchEvents } from '../hooks/useSearchEvents';
import { formatDateRangeLabel } from '../services/dateRange';
import type { SearchDatePreset, SearchDateRange } from '../types';

const categories: readonly (EventCategory | 'All')[] = ['All', 'Food', 'Drinks', 'Non-food'];

function FilterChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`min-h-11 justify-center rounded-full border px-4 ${selected ? 'border-black bg-black' : 'border-line bg-white'}`}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text className={`text-xs font-semibold ${selected ? 'text-white' : 'text-secondary'}`}>
        {label}
      </Text>
    </Pressable>
  );
}

export function SearchResultsScreen() {
  const selectedLocation = useLocationStore((state) => state.selectedLocation);
  const { query: queryParam } = useLocalSearchParams<{ query?: string | string[] }>();
  const initialQuery = Array.isArray(queryParam) ? (queryParam[0] ?? '') : (queryParam ?? '');
  const {
    criteria,
    updateCriteria,
    clearFilters,
    items,
    totalCount,
    hasMore,
    isLoading,
    isLoadingMore,
    error,
    pageError,
    refresh,
    loadMore,
    retryNextPage,
  } = useSearchEvents(initialQuery);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const hasActiveFilters =
    criteria.query.trim().length > 0 || criteria.category !== 'All' || criteria.dateRange !== null;
  const dateLabel = criteria.dateRange
    ? (criteria.datePreset ?? formatDateRangeLabel(criteria.dateRange))
    : 'Select Date';

  function toggleSaved(id: string) {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function goHome() {
    if (router.canGoBack()) router.back();
    else router.dismissTo('/');
  }

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center px-[22px] pb-3 pt-2">
        <Pressable
          onPress={goHome}
          className="mr-3 min-h-11 min-w-11 items-center justify-center rounded-full bg-white"
          accessibilityRole="button"
          accessibilityLabel="Back to Home"
        >
          <AppIcon icon={ArrowLeft} color={colors.black} size={19} />
        </Pressable>
        <Text className="text-[25px] font-bold tracking-tight text-black">Search</Text>
      </View>

      <View className="mb-2 flex-row items-center px-[22px]">
        <AppIcon icon={MapPin} size={15} color={colors.secondary} />
        <Text className="ml-2 flex-1 text-xs font-medium text-secondary">
          {selectedLocation.city}, {selectedLocation.country}
        </Text>
        <Pressable
          onPress={() => router.push('/location')}
          className="min-h-11 justify-center px-2"
          accessibilityRole="button"
          accessibilityLabel="Change city"
        >
          <Text className="text-xs font-bold text-black">Change</Text>
        </Pressable>
      </View>

      <View className="px-[22px]">
        <View className="h-[52px] flex-row items-center rounded-[15px] border border-line bg-white pl-4 pr-2">
          <View className="mr-2">
            <AppIcon icon={Search} size={19} />
          </View>
          <TextInput
            value={criteria.query}
            onChangeText={(query) => updateCriteria({ query })}
            placeholder="Events, organizers, locations"
            placeholderTextColor={colors.muted}
            className="h-full flex-1 text-[13px] text-black"
            returnKeyType="search"
            accessibilityLabel="Search events, organizers, or locations"
          />
          {criteria.query.length > 0 ? (
            <Pressable
              onPress={() => updateCriteria({ query: '' })}
              className="min-h-11 min-w-11 items-center justify-center"
              accessibilityRole="button"
              accessibilityLabel="Clear search text"
            >
              <AppIcon icon={X} size={17} color={colors.secondary} />
            </Pressable>
          ) : null}
        </View>

        <View className="mt-5 flex-row items-center">
          <AppIcon icon={CalendarDays} size={16} color={colors.secondary} />
          <Text className="ml-2 text-xs font-bold text-secondary">Date</Text>
        </View>
        <View className="flex-row items-center gap-2 py-2">
          <FilterChip
            label={dateLabel}
            selected={criteria.dateRange !== null}
            onPress={() => setDatePickerVisible(true)}
          />
          {criteria.dateRange ? (
            <Pressable
              onPress={() => updateCriteria({ dateRange: null, datePreset: null })}
              className="min-h-11 justify-center px-2"
              accessibilityRole="button"
              accessibilityLabel="Clear date range"
            >
              <Text className="text-xs font-semibold text-secondary">Clear date</Text>
            </Pressable>
          ) : null}
        </View>

        <View className="mb-1 mt-1 flex-row items-center">
          <AppIcon icon={SlidersHorizontal} size={16} color={colors.secondary} />
          <Text className="ml-2 text-xs font-bold text-secondary">Merchant category</Text>
        </View>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 py-2"
          renderItem={({ item }) => (
            <FilterChip
              label={item}
              selected={criteria.category === item}
              onPress={() => updateCriteria({ category: item })}
            />
          )}
        />
      </View>

      <FlatList
        className="flex-1"
        contentContainerClassName="px-[22px] pb-6 pt-3"
        data={items}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            saved={savedIds.has(item.id)}
            onToggleSaved={() => toggleSaved(item.id)}
          />
        )}
        onEndReached={() => void loadMore()}
        onEndReachedThreshold={0.4}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isLoading && items.length > 0}
            onRefresh={() => void refresh()}
          />
        }
        ListHeaderComponent={
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-xs font-semibold text-secondary">
              {isLoading
                ? 'Finding events…'
                : `${totalCount} ${totalCount === 1 ? 'event' : 'events'}`}
            </Text>
            {hasActiveFilters ? (
              <Pressable
                onPress={clearFilters}
                className="min-h-11 flex-row items-center"
                accessibilityRole="button"
                accessibilityLabel="Clear all search filters"
              >
                <Text className="text-xs font-bold text-black">Clear filters</Text>
              </Pressable>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          <View className="items-center rounded-2xl border border-line bg-white px-6 py-8">
            {isLoading ? (
              <ActivityIndicator color={colors.secondary} />
            ) : error ? (
              <>
                <Text className="text-[15px] font-bold text-black">Couldn’t load events</Text>
                <Text className="mt-1 text-center text-xs text-secondary">
                  Check your connection and try again.
                </Text>
                <Pressable
                  onPress={() => void refresh()}
                  className="mt-4 min-h-11 justify-center rounded-full bg-black px-5"
                  accessibilityRole="button"
                >
                  <Text className="text-xs font-bold text-white">Try again</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text className="text-[15px] font-bold text-black">No events found</Text>
                <Text className="mt-1 text-center text-xs text-secondary">
                  Try another date or category, or clear your search.
                </Text>
                {hasActiveFilters ? (
                  <Pressable
                    onPress={clearFilters}
                    className="mt-3 min-h-11 justify-center"
                    accessibilityRole="button"
                  >
                    <Text className="text-xs font-bold text-black">Clear search and filters</Text>
                  </Pressable>
                ) : null}
              </>
            )}
          </View>
        }
        ListFooterComponent={
          isLoadingMore ? (
            <View className="items-center py-4">
              <ActivityIndicator color={colors.secondary} />
            </View>
          ) : pageError ? (
            <View className="items-center py-3">
              <Text className="mb-2 text-xs text-secondary">More events couldn’t be loaded.</Text>
              <Pressable onPress={retryNextPage} className="min-h-11 justify-center px-4">
                <Text className="text-xs font-bold text-black">Retry</Text>
              </Pressable>
            </View>
          ) : hasMore ? (
            <Pressable
              onPress={() => void loadMore()}
              className="min-h-11 items-center justify-center"
            >
              <Text className="text-xs font-semibold text-secondary">Load more</Text>
            </Pressable>
          ) : items.length > 0 ? (
            <Text className="py-4 text-center text-[10px] text-muted">You’re all caught up</Text>
          ) : undefined
        }
      />
      {datePickerVisible ? (
        <DateRangePickerModal
          visible={datePickerVisible}
          initialRange={criteria.dateRange}
          initialPreset={criteria.datePreset}
          timeZone={selectedLocation.timeZone}
          onClose={() => setDatePickerVisible(false)}
          onApply={(dateRange: SearchDateRange, datePreset: SearchDatePreset | null) => {
            updateCriteria({ dateRange, datePreset });
            setDatePickerVisible(false);
          }}
          onClear={() => {
            updateCriteria({ dateRange: null, datePreset: null });
            setDatePickerVisible(false);
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}
