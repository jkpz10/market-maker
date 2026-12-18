import { useMemo, useState } from 'react';
import { eventCategories, events, filterEvents } from '../data/events';
import type { EventFilter } from '../types';

export function useDiscoverEvents() {
  const [selectedCategory, setSelectedCategory] = useState<EventFilter>('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const visibleEvents = useMemo(
    () => filterEvents(events, search, selectedCategory),
    [search, selectedCategory],
  );

  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return {
    categories: eventCategories,
    selectedCategory,
    setSelectedCategory,
    search,
    setSearch,
    saved,
    toggleSaved,
    visibleEvents,
  };
}
