import { filterEvents, listPublishedEvents } from '../../events/data/events';
import type { EventCategory, MarketEvent } from '../../events/types';
import type { SelectedLocation } from '../../location/types';
import type { SearchCriteria, SearchPage } from '../types';
import { eventMatchesDateRange } from './dateRange';

export const SEARCH_PAGE_SIZE = 6;

export function filterSearchEvents(
  events: MarketEvent[],
  criteria: SearchCriteria,
  location: SelectedLocation,
  now = new Date(),
): MarketEvent[] {
  const category = criteria.category as EventCategory | 'All';
  return filterEvents(events, criteria.query, category).filter((event) => {
    return (
      event.locationId === location.cityId &&
      eventMatchesDateRange(event.startAt, event.endAt, criteria.dateRange, location.timeZone, now)
    );
  });
}

export async function searchEvents(
  criteria: SearchCriteria,
  location: SelectedLocation,
  offset = 0,
): Promise<SearchPage> {
  const allEvents = await listPublishedEvents();
  const filtered = filterSearchEvents(allEvents, criteria, location);
  const items = filtered.slice(offset, offset + SEARCH_PAGE_SIZE);

  return {
    items,
    totalCount: filtered.length,
    hasMore: offset + items.length < filtered.length,
    nextOffset: offset + items.length,
  };
}
