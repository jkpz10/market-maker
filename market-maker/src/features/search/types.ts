import type { EventCategory, MarketEvent } from '@/features/events/types';

export type SearchDatePreset = 'Today' | 'Tomorrow' | 'This weekend' | 'Next 7 days';

export type SearchDateRange = {
  startDate: string;
  endDate: string;
};

export type SearchCriteria = {
  query: string;
  category: EventCategory | 'All';
  dateRange: SearchDateRange | null;
  datePreset: SearchDatePreset | null;
};

export type SearchPage = {
  items: MarketEvent[];
  totalCount: number;
  hasMore: boolean;
  nextOffset: number;
};
