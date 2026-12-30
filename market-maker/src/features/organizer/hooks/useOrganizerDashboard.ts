import { useEffect, useState } from 'react';
import { startDashboardRequest, type DashboardState } from '../data/dashboard-request';

export function useOrganizerDashboard(organizerId: string, eventId: string) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{
    organizerId: string;
    eventId: string;
    attempt: number;
    state: DashboardState;
  }>();
  useEffect(
    () =>
      startDashboardRequest(organizerId, eventId, (state) =>
        setResult({ organizerId, eventId, attempt, state }),
      ),
    [organizerId, eventId, attempt],
  );

  const state: DashboardState =
    result?.organizerId === organizerId && result.eventId === eventId && result.attempt === attempt
      ? result.state
      : { status: 'loading' };

  return { state, retry: () => setAttempt((previous) => previous + 1) };
}
