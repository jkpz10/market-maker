import { TZDate } from '@date-fns/tz';
import { addDays } from 'date-fns';
import type { SearchDatePreset, SearchDateRange } from '../types';

export type DateRangeInterval = {
  startInclusive: Date;
  endExclusive: Date;
};

function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function zonedDate(dateOnly: string, timeZone: string): TZDate {
  const [year, month, day] = dateOnly.split('-').map(Number);
  return new TZDate(year, month - 1, day, 0, timeZone);
}

export function getDateKeyInTimeZone(now: Date, timeZone: string): string {
  return dateKey(new TZDate(now.getTime(), timeZone));
}

export function shiftDateKey(dateOnly: string, days: number, timeZone: string): string {
  return dateKey(addDays(zonedDate(dateOnly, timeZone), days));
}

export function getDateRangeInterval(range: SearchDateRange, timeZone: string): DateRangeInterval {
  const start = zonedDate(range.startDate, timeZone);
  const end = zonedDate(shiftDateKey(range.endDate, 1, timeZone), timeZone);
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

  const localToday = new TZDate(now.getTime(), timeZone);
  const dayOfWeek = localToday.getDay();
  const daysUntilSaturday = dayOfWeek === 0 ? -1 : (6 - dayOfWeek + 7) % 7;
  const saturday = shiftDateKey(today, daysUntilSaturday, timeZone);
  return { startDate: saturday, endDate: shiftDateKey(saturday, 1, timeZone) };
}

export function formatDateRangeLabel(range: SearchDateRange): string {
  const formatter = new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const asUtcNoon = (dateOnly: string) => {
    const [year, month, day] = dateOnly.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day, 12));
  };
  const startLabel = formatter.format(asUtcNoon(range.startDate));
  if (range.startDate === range.endDate) return startLabel;
  const endLabel = formatter.format(asUtcNoon(range.endDate));
  return `${startLabel} – ${endLabel}`;
}

export function getMarkedRangeDays(range: SearchDateRange | null): string[] {
  if (!range) return [];
  const marked: string[] = [];
  let current = range.startDate;
  while (current <= range.endDate && marked.length < 366) {
    marked.push(current);
    const [year, month, day] = current.split('-').map(Number);
    const next = new Date(Date.UTC(year, month - 1, day + 1, 12));
    const nextMonth = `${next.getUTCMonth() + 1}`.padStart(2, '0');
    const nextDay = `${next.getUTCDate()}`.padStart(2, '0');
    current = `${next.getUTCFullYear()}-${nextMonth}-${nextDay}`;
  }
  return marked;
}
