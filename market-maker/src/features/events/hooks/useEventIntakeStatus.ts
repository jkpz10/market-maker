import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { AppState } from 'react-native';
import { getEventIntakeStatus } from '../data/events';
import type { EventIntakeStatus, MarketEvent } from '../types';

export function useEventIntakeStatus(event?: MarketEvent): EventIntakeStatus {
  const [now, setNow] = useState(() => new Date());
  const startAt = event?.startAt;
  const endAt = event?.endAt;
  const deadline = event?.applicationDeadline;

  useFocusEffect(
    useCallback(() => {
      setNow(new Date());
      const subscription = AppState.addEventListener('change', (state) => {
        if (state === 'active') setNow(new Date());
      });
      return () => subscription.remove();
    }, []),
  );

  useEffect(() => {
    if (!startAt || !endAt || !deadline) return;
    const nextBoundary = [startAt, endAt, deadline]
      .map(Date.parse)
      .filter((time) => time > now.getTime())
      .sort((left, right) => left - right)[0];
    if (nextBoundary === undefined) return;
    const timer = setTimeout(() => setNow(new Date()), nextBoundary - now.getTime() + 5);
    return () => clearTimeout(timer);
  }, [startAt, endAt, deadline, now]);

  return event ? getEventIntakeStatus(event, now) : 'closed';
}
