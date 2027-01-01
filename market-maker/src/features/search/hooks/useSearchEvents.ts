import { useCallback, useEffect, useRef, useState } from 'react';
import { searchEvents } from '../services/searchEvents';
import type { SearchCriteria } from '../types';
import type { MarketEvent } from '@/features/events/types';
import { useDrafts } from '@/features/organizer/drafts/useDrafts';
import { useLocationStore } from '@/features/location/stores/locationStore';

const initialCriteria: SearchCriteria = {
  query: '',
  category: 'All',
  dateRange: null,
  datePreset: null,
};

export function useSearchEvents(initialQuery = '') {
  const { records } = useDrafts();
  const selectedLocation = useLocationStore((state) => state.selectedLocation);
  const hasHydratedLocation = useLocationStore((state) => state.hasHydrated);
  const initialLocationResolved = useLocationStore((state) => state.initialLocationResolved);
  const locationReady = hasHydratedLocation && initialLocationResolved;
  const [criteria, setCriteria] = useState(() => ({ ...initialCriteria, query: initialQuery }));
  const lastInitialQuery = useRef(initialQuery);
  const [items, setItems] = useState<MarketEvent[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [nextOffset, setNextOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [pageError, setPageError] = useState(false);

  const loadFirstPage = useCallback(async () => {
    if (!locationReady) return;
    setIsLoading(true);
    setError(false);
    setPageError(false);
    try {
      const page = await searchEvents(criteria, selectedLocation);
      setItems(page.items);
      setTotalCount(page.totalCount);
      setNextOffset(page.nextOffset);
      setHasMore(page.hasMore);
    } catch {
      setItems([]);
      setTotalCount(0);
      setNextOffset(0);
      setHasMore(false);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }, [criteria, locationReady, selectedLocation]);

  useEffect(() => {
    if (!locationReady) return;
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadFirstPage();
    });
    return () => {
      cancelled = true;
    };
  }, [locationReady, loadFirstPage, records]);

  useEffect(() => {
    if (initialQuery === lastInitialQuery.current) return;
    lastInitialQuery.current = initialQuery;
    setCriteria((current) => ({ ...current, query: initialQuery }));
  }, [initialQuery]);

  const loadMore = useCallback(
    async (retry = false) => {
      if (!hasMore || isLoading || isLoadingMore || (pageError && !retry)) return;
      setIsLoadingMore(true);
      setPageError(false);
      try {
        const page = await searchEvents(criteria, selectedLocation, nextOffset);
        setItems((current) => {
          const existingIds = new Set(current.map((event) => event.id));
          return [...current, ...page.items.filter((event) => !existingIds.has(event.id))];
        });
        setNextOffset(page.nextOffset);
        setHasMore(page.hasMore);
      } catch {
        setPageError(true);
      } finally {
        setIsLoadingMore(false);
      }
    },
    [criteria, hasMore, isLoading, isLoadingMore, nextOffset, pageError, selectedLocation],
  );

  const retryNextPage = useCallback(() => void loadMore(true), [loadMore]);

  const updateCriteria = useCallback((next: Partial<SearchCriteria>) => {
    setCriteria((current) => ({ ...current, ...next }));
  }, []);

  const clearFilters = useCallback(() => {
    setCriteria(initialCriteria);
  }, []);

  return {
    criteria,
    selectedLocation,
    hasHydratedLocation: locationReady,
    updateCriteria,
    clearFilters,
    items,
    totalCount,
    hasMore,
    isLoading,
    isLoadingMore,
    error,
    pageError,
    refresh: loadFirstPage,
    loadMore,
    retryNextPage,
  };
}
