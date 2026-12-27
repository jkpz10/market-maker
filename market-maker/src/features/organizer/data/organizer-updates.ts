import { getOwnedOrganizerEvent } from './organizer-events.ts';

const updatesByEvent = new Map([
  [
    'weekend-market',
    [
      {
        id: 'friday-application',
        title: 'New application',
        description: 'A new merchant applied to Friday Makers Night.',
      },
      {
        id: 'friday-payment',
        title: 'Payment awaiting review',
        description: 'A merchant submitted booth payment details.',
      },
    ],
  ],
  [
    'sunday-social',
    [
      {
        id: 'sunday-application',
        title: 'New application',
        description: 'A new merchant applied to Sunday Coffee Fair.',
      },
    ],
  ],
]);

export function getOrganizerUpdates(organizerId: string, eventId: string) {
  if (!getOwnedOrganizerEvent(organizerId, eventId)) return [];
  return updatesByEvent.get(eventId) ?? [];
}
