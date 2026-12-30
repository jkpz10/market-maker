import { getOwnedOrganizerEvent } from './organizer-events.ts';
import { getOrganizerUpdates } from './organizer-updates.ts';

export type Applicant = {
  businessId: string;
  name: string;
  review: 'requested' | 'accepted' | 'waitlisted' | 'declined';
  reservation: 'none' | 'invited' | 'secured';
  permitsMissing: boolean;
  balance: number;
  stallAssigned: boolean;
};

export type OrganizerDashboardSnapshot = {
  organizerId: string;
  eventId: string;
  capacity: number;
  interestedBusinessIds: string[];
  applicants: Applicant[];
  unreadUpdates: ReturnType<typeof getOrganizerUpdates>;
};

export type DashboardFilter = 'pending' | 'permits' | 'balances' | 'stalls' | 'updates';

const applicant = (
  businessId: string,
  name: string,
  review: Applicant['review'],
  reservation: Applicant['reservation'] = 'none',
  details: Partial<Pick<Applicant, 'permitsMissing' | 'balance' | 'stallAssigned'>> = {},
): Applicant => ({
  businessId,
  name,
  review,
  reservation,
  permitsMissing: false,
  balance: 0,
  stallAssigned: reservation === 'secured',
  ...details,
});

const friday = [
  applicant('business-river-coffee', 'River Coffee Cart', 'requested', 'none', {
    permitsMissing: true,
  }),
  applicant('paper-studio', 'Paper Studio', 'requested'),
  applicant('wildflower', 'Wildflower Crafts', 'waitlisted'),
  applicant('bakes', 'Sunday Bakes', 'waitlisted'),
  applicant('mango', 'Mango & Co.', 'accepted', 'secured', {
    permitsMissing: true,
    stallAssigned: false,
  }),
  applicant('clay', 'Clay House', 'accepted', 'secured'),
  applicant('loom', 'The Loom', 'accepted', 'secured', { stallAssigned: false }),
  applicant('citrus', 'Citrus Kitchen', 'accepted', 'secured'),
  applicant('bean', 'Bean Stories', 'accepted', 'secured', { balance: 500 }),
  applicant('noodle', 'Noodle Cart', 'accepted', 'invited', { balance: 1500 }),
  applicant('fern', 'Fern Goods', 'accepted'),
  applicant('thread', 'Thread & Needle', 'accepted'),
];

const sunday = [
  applicant('business-river-coffee', 'River Coffee Cart', 'accepted', 'secured'),
  applicant('clay', 'Clay House', 'accepted', 'secured', { permitsMissing: true }),
  applicant('bean', 'Bean Stories', 'accepted', 'secured', { stallAssigned: false }),
  applicant('bakes', 'Sunday Bakes', 'accepted'),
  applicant('tea', 'Steep & Sip', 'requested'),
  applicant('paper-studio', 'Paper Studio', 'waitlisted'),
];

const repeat = [
  applicant('business-river-coffee', 'River Coffee Cart', 'accepted', 'secured', {
    stallAssigned: false,
  }),
  applicant('fern', 'Fern Goods', 'requested'),
];

const city = [
  applicant('city-bakery', 'Carmen Bakery', 'accepted', 'secured'),
  applicant('city-coffee', 'Carmen Coffee', 'accepted', 'secured'),
  applicant('city-flowers', 'Corner Florist', 'accepted', 'secured', { stallAssigned: false }),
  applicant('city-noodles', 'Lunch Noodles', 'accepted'),
  applicant('city-jams', 'Local Jams', 'requested'),
  applicant('city-crafts', 'Carmen Crafts', 'waitlisted'),
];

const fixtures = new Map<string, { applicants: Applicant[]; interested: string[] }>([
  [
    'weekend-market',
    {
      applicants: friday,
      interested: [
        ...friday.map((row) => row.businessId),
        'beads',
        'stitch',
        'tea',
        'fruit',
        'woven',
      ],
    },
  ],
  ['sunday-social', { applicants: sunday, interested: sunday.map((row) => row.businessId) }],
  [
    'weekend-market-repeat',
    { applicants: repeat, interested: ['business-river-coffee', 'fern', 'citrus'] },
  ],
  ['current-market', { applicants: city, interested: city.map((row) => row.businessId) }],
]);

export async function getOrganizerDashboard(
  organizerId: string,
  eventId: string,
): Promise<OrganizerDashboardSnapshot> {
  const event = getOwnedOrganizerEvent(organizerId, eventId);
  if (!event) throw new Error('This event is unavailable.');
  const fixture = fixtures.get(eventId);
  // Simulate independent response times while the service is backed by local data.
  await new Promise<void>((resolve) =>
    setTimeout(resolve, eventId === 'weekend-market' ? 350 : 150),
  );
  return {
    organizerId,
    eventId,
    capacity: event.capacity,
    interestedBusinessIds: [...(fixture?.interested ?? [])],
    applicants: (fixture?.applicants ?? []).map((row) => ({ ...row })),
    unreadUpdates: getOrganizerUpdates(organizerId, eventId).map((update) => ({ ...update })),
  };
}

export function getDashboardMetrics(snapshot: OrganizerDashboardSnapshot) {
  return {
    interested: new Set(snapshot.interestedBusinessIds).size,
    applicants: snapshot.applicants.length,
    accepted: snapshot.applicants.filter((row) => row.review === 'accepted').length,
    remaining: Math.max(
      0,
      snapshot.capacity - snapshot.applicants.filter((row) => row.reservation !== 'none').length,
    ),
  };
}

export function getDashboardRoster(snapshot: OrganizerDashboardSnapshot, filter: DashboardFilter) {
  if (filter === 'updates') {
    return snapshot.unreadUpdates.map((update) => ({
      id: update.id,
      name: update.title,
      detail: update.description,
    }));
  }
  return snapshot.applicants
    .filter((row) => {
      switch (filter) {
        case 'pending':
          return row.review === 'requested';
        case 'permits':
          return row.review !== 'declined' && row.permitsMissing;
        case 'balances':
          return row.review === 'accepted' && row.reservation !== 'none' && row.balance > 0;
        case 'stalls':
          return row.reservation === 'secured' && !row.stallAssigned;
      }
    })
    .map((row) => ({
      id: row.businessId,
      name: row.name,
      detail:
        filter === 'balances' ? `₱${row.balance.toLocaleString('en-PH')} outstanding` : undefined,
    }));
}
