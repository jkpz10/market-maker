import { useCallback, useEffect, useState } from 'react';
import { searchEvents } from '../services/searchEvents';
import type { SearchCriteria } from '../types';
import type { MarketEvent } from '@/features/events/types';

const initialCriteria: SearchCriteria = {
  query: '',
  category: 'All',
  date: 'Any date',
};

export function useSearchEvents() {
  const [criteria, setCriteria] = useState(initialCriteria);
  const [items, setItems] = useState<MarketEvent[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [nextOffset, setNextOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [pageError, setPageError] = useState(false);

  const loadFirstPage = useCallback(async () => {
    setIsLoading(true);
    setError(false);
    setPageError(false);
    try {
      const page = await searchEvents(criteria);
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
  }, [criteria]);

  useEffect(() => {
    void loadFirstPage();
  }, [loadFirstPage]);

  const loadMore = useCallback(
    async (retry = false) => {
      if (!hasMore || isLoading || isLoadingMore || (pageError && !retry)) return;
      setIsLoadingMore(true);
      setPageError(false);
      try {
        const page = await searchEvents(criteria, nextOffset);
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
    [criteria, hasMore, isLoading, isLoadingMore, nextOffset, pageError],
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
