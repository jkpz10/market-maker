import { tz } from '@date-fns/tz';
import { format, isSameDay, isSameYear } from 'date-fns';
import type { MarketEvent } from '../types';

export function formatEventDateRange({
  startAt,
  endAt,
  timeZone,
}: Pick<MarketEvent, 'startAt' | 'endAt' | 'timeZone'>): string {
  const zone = { in: tz(timeZone) };
  if (isSameDay(startAt, endAt, zone)) return format(startAt, 'MMM d', zone);
  const pattern = isSameYear(startAt, endAt, zone) ? 'MMM d' : 'MMM d, yyyy';
  return `${format(startAt, pattern, zone)}–${format(endAt, pattern, zone)}`;
}
