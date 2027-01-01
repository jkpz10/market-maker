import type { MarketEvent } from '../../events/types';

type DraftRecord = { organizerId: string; event: MarketEvent };
type Storage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
type Snapshot = { status: 'ready' | 'loading' | 'error'; records: readonly DraftRecord[] };
const storageKey = 'market-maker:organizer-drafts:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isDraftRecord(value: unknown): value is DraftRecord {
  if (!isRecord(value) || typeof value.organizerId !== 'string' || !isRecord(value.event))
    return false;
  const event = value.event;
  if (event.publicationMode !== undefined && event.publicationMode !== 'applications' && event.publicationMode !== 'interest') return false;
  const strings = [
    'id',
    'title',
    'organizer',
    'startAt',
    'endAt',
    'place',
    'locationId',
    'city',
    'timeZone',
    'fee',
    'accent',
    'tag',
    'description',
    'applicationDeadline',
  ];
  if (
    !['draft', 'published', 'closed', 'completed', 'cancelled'].some(
      (status) => status === event.status,
    ) ||
    strings.some((key) => typeof event[key] !== 'string')
  )
    return false;
  for (const key of ['startAt', 'endAt', 'applicationDeadline']) {
    const date = event[key];
    if (typeof date !== 'string' || !Number.isFinite(Date.parse(date))) return false;
  }
  if (typeof event.timeZone !== 'string') return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone: event.timeZone });
  } catch {
    return false;
  }
  if (
    !Array.isArray(event.categories) ||
    !event.categories.every(
      (category) => category === 'Food' || category === 'Drinks' || category === 'Non-food',
    )
  )
    return false;
  if (!Array.isArray(event.rules) || !event.rules.every((rule) => typeof rule === 'string'))
    return false;
  if (!Number.isSafeInteger(event.capacity) || !isRecord(event.applicationCounts)) return false;
  for (const key of ['submitted', 'accepted', 'waitlisted', 'secured']) {
    const count = event.applicationCounts[key];
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 0) return false;
  }
  for (const key of ['coverImageUrl', 'setupInstructions', 'venueAddress']) {
    if (event[key] !== undefined && typeof event[key] !== 'string') return false;
  }
  for (const key of ['rentalFee', 'downpayment', 'interestTarget']) {
    if (
      event[key] !== undefined &&
      (typeof event[key] !== 'number' || !Number.isFinite(event[key]))
    )
      return false;
  }
  if (event.venuePin !== undefined) {
    if (
      !isRecord(event.venuePin) ||
      typeof event.venuePin.latitude !== 'number' ||
      !Number.isFinite(event.venuePin.latitude) ||
      typeof event.venuePin.longitude !== 'number' ||
      !Number.isFinite(event.venuePin.longitude)
    )
      return false;
  }
  return true;
}

export function createDraftRepository(initialStorage?: Storage) {
  let storage = initialStorage;
  let state: Snapshot = { status: storage ? 'loading' : 'ready', records: [] };
  let queue = Promise.resolve();
  const listeners = new Set<() => void>();
  const publish = (next: Snapshot) => {
    state = next;
    listeners.forEach((listener) => listener());
  };
  const repository = {
    getSnapshot: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    async hydrate(nextStorage?: Storage) {
      storage = nextStorage ?? storage;
      if (!storage) return;
      publish({ status: 'loading', records: state.records });
      try {
        const raw = await storage.getItem(storageKey);
        const records: unknown = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(records) || !records.every(isDraftRecord)) {
          throw new Error('Invalid stored events');
        }
        publish({ status: 'ready', records });
      } catch {
        publish({ status: 'error', records: state.records });
      }
    },
    save(organizerId: string, event: MarketEvent): Promise<void> {
      const operation = queue.then(async () => {
        if (state.status !== 'ready') throw new Error('Event storage unavailable.');
        const records = [
          ...state.records.filter(
            (record) => record.organizerId !== organizerId || record.event.id !== event.id,
          ),
          { organizerId, event },
        ];
        if (storage) await storage.setItem(storageKey, JSON.stringify(records));
        publish({ status: 'ready', records });
      });
      queue = operation.catch(() => {});
      return operation;
    },
  };
  return repository;
}

export const draftRepository = createDraftRepository();
