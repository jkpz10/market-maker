import { AppState } from 'react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import {
  eventCategories,
  getDiscoverSections,
  getNextCurrentEventBoundary,
  getUpcomingEvents,
  listDiscoverableEvents,
} from '../data/events';
import type { MarketEvent } from '../types';
import { useLocationStore } from '@/features/location/stores/locationStore';

const PAGE_SIZE = 3;

type FeedState = 'loading' | 'ready' | 'error';

export function useDiscoverEvents() {
  const hasHydratedLocation = useLocationStore((state) => state.hasHydrated);
  const initialLocationResolved = useLocationStore((state) => state.initialLocationResolved);
  const locationReady = hasHydratedLocation && initialLocationResolved;
  const [events, setEvents] = useState<MarketEvent[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [feedState, setFeedState] = useState<FeedState>('loading');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [isFocused, setIsFocused] = useState(false);
  const [isAppActive, setIsAppActive] = useState(AppState.currentState === 'active');
  const selectedLocation = useLocationStore((state) => state.selectedLocation);
  const lastLoadedCity = useRef(selectedLocation.cityId);

  const loadEvents = useCallback(
    async (refresh = false) => {
      if (!locationReady) return;
      setFeedState((current) => (current === 'ready' && !refresh ? 'ready' : 'loading'));
      if (refresh) setIsRefreshing(true);
      try {
        const result = await listDiscoverableEvents();
        setEvents(result);
        if (refresh || lastLoadedCity.current !== selectedLocation.cityId) {
          setVisibleCount(PAGE_SIZE);
          lastLoadedCity.current = selectedLocation.cityId;
        }
        setFeedState('ready');
      } catch {
        setFeedState('error');
      } finally {
        setIsRefreshing(false);
      }
    },
    [locationReady, selectedLocation.cityId],
  );

  const refreshForActivation = useCallback(() => {
    if (!locationReady) return;
    setCurrentTime(new Date());
    void loadEvents();
  }, [loadEvents, locationReady]);

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      setIsAppActive(AppState.currentState === 'active');
      refreshForActivation();
      let previousState = AppState.currentState;
      const subscription = AppState.addEventListener('change', (nextState) => {
        const returnedToForeground = previousState !== 'active' && nextState === 'active';
        previousState = nextState;
        setIsAppActive(nextState === 'active');
        if (returnedToForeground) refreshForActivation();
      });

      return () => {
        setIsFocused(false);
        subscription.remove();
      };
    }, [refreshForActivation]),
  );

  const { currentEvents, featuredEvents } = useMemo(
    () => getDiscoverSections(events, currentTime, selectedLocation.city, selectedLocation.cityId),
    [events, currentTime, selectedLocation.city, selectedLocation.cityId],
  );
  const upcomingEvents = useMemo(
    () => getUpcomingEvents(events, currentTime, selectedLocation.cityId),
    [events, currentTime, selectedLocation.cityId],
  );
  const visibleEvents = upcomingEvents.slice(0, visibleCount);
  const hasMore = visibleCount < upcomingEvents.length;
  const nextEventBoundary = useMemo(
    () =>
      getNextCurrentEventBoundary(
        events,
        currentTime,
        selectedLocation.city,
        selectedLocation.cityId,
      ),
    [events, currentTime, selectedLocation.city, selectedLocation.cityId],
  );

  useEffect(() => {
    if (feedState !== 'ready' || !isFocused || !isAppActive || nextEventBoundary === null) return;
    const delay = Math.max(0, nextEventBoundary - currentTime.getTime()) + 5;
    const timeout = setTimeout(() => setCurrentTime(new Date()), delay);
    return () => clearTimeout(timeout);
  }, [currentTime, feedState, isAppActive, isFocused, nextEventBoundary]);

  const loadMore = useCallback(() => {
    if (feedState !== 'ready' || !hasMore) return;
    setVisibleCount((current) => Math.min(current + PAGE_SIZE, upcomingEvents.length));
  }, [feedState, hasMore, upcomingEvents.length]);

  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return {
    categories: eventCategories,
    currentEvents,
    featuredEvents,
    upcomingEvents,
    visibleEvents,
    saved,
    toggleSaved,
    feedState,
    isRefreshing,
    hasMore,
    loadMore,
    retry: () => loadEvents(),
    refresh: () => loadEvents(true),
    selectedLocation,
  };
}
