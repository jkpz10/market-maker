import { TZDate, tz } from '@date-fns/tz';
import { differenceInCalendarDays, format, isValid, parseISO } from 'date-fns';
import { DEFAULT_DISCOVERY_LOCATION } from '../../events/data/events.ts';
import type { EventCategory, MarketEvent } from '../../events/types';

export type DraftForm = {
  title: string;
  coverImageUrl: string;
  description: string;
  place: string;
  venueAddress: string;
  city: string;
  locationId: string;
  timeZone: string;
  latitude: string;
  longitude: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  deadlineDate: string;
  deadlineTime: string;
  categories: EventCategory[];
  capacity: string;
  rentalFee: string;
  downpayment: string;
  rules: string;
  setupInstructions: string;
  interestTarget: string;
};

export function draftFormFromEvent(event?: MarketEvent, duplicate = false): DraftForm {
  const zone = { in: tz(event?.timeZone ?? DEFAULT_DISCOVERY_LOCATION.timeZone) };
  const dates = (value?: string) =>
    value && !duplicate
      ? [format(value, 'yyyy-MM-dd', zone), format(value, 'HH:mm', zone)]
      : ['', ''];
  const [startDate, startTime] = dates(event?.startAt);
  const [endDate, endTime] = dates(event?.endAt);
  const [deadlineDate, deadlineTime] = dates(event?.applicationDeadline);
  return {
    title: event?.title ?? '',
    coverImageUrl: event?.coverImageUrl ?? '',
    description: event?.description ?? '',
    place: event?.place ?? '',
    venueAddress: event?.venueAddress ?? '',
    city: event?.city ?? DEFAULT_DISCOVERY_LOCATION.city,
    locationId: event?.locationId ?? DEFAULT_DISCOVERY_LOCATION.cityId,
    timeZone: event?.timeZone ?? DEFAULT_DISCOVERY_LOCATION.timeZone,
    latitude: event?.venuePin?.latitude.toString() ?? '',
    longitude: event?.venuePin?.longitude.toString() ?? '',
    startDate,
    startTime,
    endDate,
    endTime,
    deadlineDate,
    deadlineTime,
    categories: [...(event?.categories ?? [])],
    capacity: event?.capacity.toString() ?? '',
    rentalFee:
      event?.rentalFee?.toString() ??
      event?.fee.match(/\d[\d,]*(?:\.\d{1,2})?/)?.[0].replace(/,/g, '') ??
      '',
    downpayment: event?.downpayment?.toString() ?? '0',
    rules: event?.rules.join('\n') ?? '',
    setupInstructions: event?.setupInstructions ?? '',
    interestTarget: event?.interestTarget?.toString() ?? '',
  };
}

function localInstant(date: string, time: string, timeZone: string): string | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return;
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  try {
    const local = new TZDate(year, month - 1, day, hour, minute, timeZone);
    if (format(local, 'yyyy-MM-dd HH:mm', { in: tz(timeZone) }) !== date + ' ' + time) return;
    return new Date(local.getTime()).toISOString();
  } catch {
    return;
  }
}

function positiveInteger(value: string) {
  return /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) && Number(value) > 0;
}

function amount(value: string) {
  return /^\d+(\.\d{1,2})?$/.test(value) && Number.isSafeInteger(Math.round(Number(value) * 100));
}

export function rentalBreakdown(form: DraftForm) {
  if (
    !amount(form.rentalFee) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(form.startDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(form.endDate)
  )
    return undefined;
  const start = parseISO(form.startDate);
  const end = parseISO(form.endDate);
  if (!isValid(start) || !isValid(end)) return undefined;
  const days = differenceInCalendarDays(end, start) + 1;
  if (days < 1) return undefined;
  return { days, dailyFee: Number(form.rentalFee) / days };
}

type ValidatedForm = Omit<
  MarketEvent,
  'id' | 'organizer' | 'accent' | 'tag' | 'status' | 'applicationCounts'
>;
export type DraftValidation = { errors: Record<string, string>; fields?: ValidatedForm };

export function validateDraft(form: DraftForm, allowMissingVenuePin = false): DraftValidation {
  const errors: Record<string, string> = {};
  const zone = form.timeZone.trim();
  try {
    new Intl.DateTimeFormat('en', { timeZone: zone });
  } catch {
    errors.timeZone = 'Enter a valid IANA time zone.';
  }
  for (const field of ['title', 'place', 'city'] as const) {
    if (!form[field].trim()) errors[field] = 'Required.';
  }
  if (form.coverImageUrl.trim()) {
    try {
      if (!['https:', 'http:'].includes(new URL(form.coverImageUrl.trim()).protocol))
        throw new Error();
    } catch {
      errors.coverImageUrl = 'Enter a valid image URL.';
    }
  }
  const latitude = Number(form.latitude);
  const longitude = Number(form.longitude);
  const omitVenuePin = allowMissingVenuePin && !form.latitude.trim() && !form.longitude.trim();
  if (!omitVenuePin) {
    if (!form.latitude.trim() || !Number.isFinite(latitude) || Math.abs(latitude) > 90)
      errors.latitude = 'Enter a latitude from -90 to 90.';
    if (!form.longitude.trim() || !Number.isFinite(longitude) || Math.abs(longitude) > 180)
      errors.longitude = 'Enter a longitude from -180 to 180.';
  }
  const startAt = localInstant(form.startDate, form.startTime, zone);
  const endAt = localInstant(form.endDate, form.endTime, zone);
  const applicationDeadline = localInstant(form.deadlineDate, form.deadlineTime, zone);
  if (!startAt) errors.startDate = 'Choose a valid start date and time.';
  if (!endAt) errors.endDate = 'Choose a valid end date and time.';
  if (startAt && endAt && endAt <= startAt) errors.endDate = 'End must be after the start.';
  if (!applicationDeadline || (startAt && applicationDeadline > startAt))
    errors.deadlineDate = 'Deadline must be a valid date and time on or before the start.';
  if (!form.categories.length) errors.categories = 'Select at least one category.';
  if (!positiveInteger(form.capacity)) errors.capacity = 'Enter a positive whole number of booths.';
  if (!amount(form.rentalFee)) errors.rentalFee = 'Enter a valid fee (up to two decimal places).';
  if (!amount(form.downpayment) || Number(form.downpayment) > Number(form.rentalFee))
    errors.downpayment = 'Enter a downpayment between zero and the rental fee.';
  if (form.interestTarget.trim() && !positiveInteger(form.interestTarget.trim()))
    errors.interestTarget = 'Enter a positive whole number or leave blank.';
  if (Object.keys(errors).length || !startAt || !endAt || !applicationDeadline) return { errors };
  const rentalFee = Number(form.rentalFee);
  return {
    errors,
    fields: {
      title: form.title.trim(),
      coverImageUrl: form.coverImageUrl.trim(),
      description: form.description.trim(),
      place: form.place.trim(),
      venueAddress: form.venueAddress.trim() || undefined,
      city: form.city.trim(),
      locationId: form.locationId,
      timeZone: zone,
      venuePin: omitVenuePin ? undefined : { latitude, longitude },
      startAt,
      endAt,
      applicationDeadline,
      categories: [...form.categories],
      capacity: Number(form.capacity),
      rentalFee,
      downpayment: Number(form.downpayment),
      fee: '₱' + rentalFee.toLocaleString('en-PH', { maximumFractionDigits: 2 }),
      rules: form.rules
        .split('\n')
        .map((rule) => rule.trim())
        .filter(Boolean),
      setupInstructions: form.setupInstructions.trim(),
      interestTarget: form.interestTarget.trim() ? Number(form.interestTarget) : undefined,
    },
  };
}
