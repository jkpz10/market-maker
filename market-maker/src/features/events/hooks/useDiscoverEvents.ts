import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  eventCategories,
  getCurrentWeekEvents,
  getUpcomingEvents,
  listPublishedEvents,
} from '../data/events';
import type { MarketEvent } from '../types';

const PAGE_SIZE = 3;

type FeedState = 'loading' | 'ready' | 'error';

export function useDiscoverEvents() {
  const [events, setEvents] = useState<MarketEvent[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [feedState, setFeedState] = useState<FeedState>('loading');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  const loadEvents = useCallback(async (refresh = false) => {
    setFeedState((current) => (current === 'ready' && !refresh ? 'ready' : 'loading'));
    if (refresh) setIsRefreshing(true);
    try {
      const result = await listPublishedEvents();
      setEvents(result);
      setVisibleCount(PAGE_SIZE);
      setFeedState('ready');
    } catch {
      setFeedState('error');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const featuredEvents = useMemo(() => getCurrentWeekEvents(events), [events]);
  const upcomingEvents = useMemo(() => getUpcomingEvents(events), [events]);
  const visibleEvents = upcomingEvents.slice(0, visibleCount);
  const hasMore = visibleCount < upcomingEvents.length;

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
  };
}
