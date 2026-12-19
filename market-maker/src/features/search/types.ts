import type { EventCategory, MarketEvent } from '@/features/events/types';

export type SearchDateFilter = 'Any date' | 'This week' | 'This weekend';

export type SearchCriteria = {
  query: string;
  category: EventCategory | 'All';
  date: SearchDateFilter;
};

export type SearchPage = {
  items: MarketEvent[];
  totalCount: number;
  hasMore: boolean;
  nextOffset: number;
};
