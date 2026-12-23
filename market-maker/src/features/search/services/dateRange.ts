import { tz } from '@date-fns/tz';
import { addDays, format, getDay, parseISO } from 'date-fns';
import type { SearchDatePreset, SearchDateRange } from '../types';

export type DateRangeInterval = {
  startInclusive: Date;
  endExclusive: Date;
};

export function getDateKeyInTimeZone(now: Date, timeZone: string): string {
  return format(now, 'yyyy-MM-dd', { in: tz(timeZone) });
}

export function shiftDateKey(dateOnly: string, days: number, timeZone: string): string {
  const date = parseISO(dateOnly, { in: tz(timeZone) });
  return format(addDays(date, days), 'yyyy-MM-dd');
}

export function getDateRangeInterval(range: SearchDateRange, timeZone: string): DateRangeInterval {
  const zone = { in: tz(timeZone) };
  const start = parseISO(range.startDate, zone);
  const end = addDays(parseISO(range.endDate, zone), 1);
  return { startInclusive: new Date(start.getTime()), endExclusive: new Date(end.getTime()) };
}

export function eventMatchesDateRange(
  startAt: string,
  endAt: string,
  range: SearchDateRange | null,
  timeZone: string,
  now: Date,
): boolean {
  const eventStart = Date.parse(startAt);
  const eventEnd = Date.parse(endAt);
  if (!Number.isFinite(eventStart) || !Number.isFinite(eventEnd) || eventEnd <= now.getTime()) {
    return false;
  }
  if (!range) return true;
  const interval = getDateRangeInterval(range, timeZone);
  return (
    eventStart < interval.endExclusive.getTime() && eventEnd > interval.startInclusive.getTime()
  );
}

export function createPresetRange(
  preset: SearchDatePreset,
  now: Date,
  timeZone: string,
): SearchDateRange {
  const today = getDateKeyInTimeZone(now, timeZone);
  if (preset === 'Today') return { startDate: today, endDate: today };
  if (preset === 'Tomorrow') {
    const tomorrow = shiftDateKey(today, 1, timeZone);
    return { startDate: tomorrow, endDate: tomorrow };
  }
  if (preset === 'Next 7 days') {
    return { startDate: today, endDate: shiftDateKey(today, 6, timeZone) };
  }

  const dayOfWeek = getDay(now, { in: tz(timeZone) });
  const daysUntilSaturday = dayOfWeek === 0 ? -1 : (6 - dayOfWeek + 7) % 7;
  const saturday = shiftDateKey(today, daysUntilSaturday, timeZone);
  return { startDate: saturday, endDate: shiftDateKey(saturday, 1, timeZone) };
}

export function formatDateRangeLabel(range: SearchDateRange): string {
  const zone = { in: tz('UTC') };
  const startLabel = format(parseISO(range.startDate, zone), 'MMM d');
  if (range.startDate === range.endDate) return startLabel;
  const endLabel = format(parseISO(range.endDate, zone), 'MMM d');
  return `${startLabel} – ${endLabel}`;
}

export function getMarkedRangeDays(range: SearchDateRange | null): string[] {
  if (!range) return [];
  const marked: string[] = [];
  let current = range.startDate;
  while (current <= range.endDate && marked.length < 366) {
    marked.push(current);
    current = shiftDateKey(current, 1, 'UTC');
  }
  return marked;
}
