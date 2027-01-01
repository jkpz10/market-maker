import { getOrganizerDashboard, type OrganizerDashboardSnapshot } from './organizer-dashboard.ts';

export type DashboardState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; snapshot: OrganizerDashboardSnapshot };

export function startDashboardRequest(
  organizerId: string,
  eventId: string,
  publish: (state: DashboardState) => void,
  fetchDashboard = getOrganizerDashboard,
) {
  let active = true;
  publish({ status: 'loading' });
  void fetchDashboard(organizerId, eventId).then(
    (snapshot) => {
      if (!active) return;
      if (snapshot.organizerId !== organizerId || snapshot.eventId !== eventId) {
        publish({ status: 'error' });
        return;
      }
      publish({ status: 'success', snapshot });
    },
    () => {
      if (active) publish({ status: 'error' });
    },
  );
  return () => {
    active = false;
  };
}
