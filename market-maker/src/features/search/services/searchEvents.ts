import { filterEvents, listPublishedEvents } from '@/features/events/data/events';
import type { EventCategory, MarketEvent } from '@/features/events/types';
import type { SearchCriteria, SearchDateFilter, SearchPage } from '../types';

export const SEARCH_PAGE_SIZE = 6;

function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfWeek(date: Date): Date {
  const day = startOfLocalDay(date);
  const daysSinceMonday = (day.getDay() + 6) % 7;
  day.setDate(day.getDate() - daysSinceMonday);
  return day;
}

function matchesDateFilter(event: MarketEvent, dateFilter: SearchDateFilter, now: Date): boolean {
  if (dateFilter === 'Any date') return true;

  const eventStart = new Date(event.startAt);
  if (Number.isNaN(eventStart.getTime())) return false;

  const weekStart = startOfWeek(now);
  const nextWeekStart = new Date(weekStart);
  nextWeekStart.setDate(nextWeekStart.getDate() + 7);

  if (dateFilter === 'This week') {
    return eventStart >= weekStart && eventStart < nextWeekStart;
  }

  const saturday = new Date(weekStart);
  saturday.setDate(saturday.getDate() + 5);
  const monday = new Date(saturday);
  monday.setDate(monday.getDate() + 2);
  return eventStart >= saturday && eventStart < monday;
}

export function filterSearchEvents(
  events: MarketEvent[],
  criteria: SearchCriteria,
  now = new Date(),
): MarketEvent[] {
  const category = criteria.category as EventCategory | 'All';
  const today = startOfLocalDay(now);
  return filterEvents(events, criteria.query, category).filter((event) => {
    const startsAt = new Date(event.startAt);
    return startsAt >= today && matchesDateFilter(event, criteria.date, now);
  });
}

export async function searchEvents(criteria: SearchCriteria, offset = 0): Promise<SearchPage> {
  const allEvents = await listPublishedEvents();
  const filtered = filterSearchEvents(allEvents, criteria);
  const items = filtered.slice(offset, offset + SEARCH_PAGE_SIZE);

  return {
    items,
    totalCount: filtered.length,
    hasMore: offset + items.length < filtered.length,
    nextOffset: offset + items.length,
  };
}
