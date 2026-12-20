import { useEffect } from 'react';
import { detectCurrentCity } from '../services/currentLocation';
import { toSelectedLocation } from '../data/locationCatalog';
import { useLocationStore } from '../stores/locationStore';

export function useInitialLocation() {
  const hasHydrated = useLocationStore((state) => state.hasHydrated);
  const initialLocationResolved = useLocationStore((state) => state.initialLocationResolved);
  const setSelectedLocation = useLocationStore((state) => state.setSelectedLocation);
  const setInitialLocationResolved = useLocationStore((state) => state.setInitialLocationResolved);

  useEffect(() => {
    if (!hasHydrated || initialLocationResolved) return;
    let isMounted = true;

    void detectCurrentCity().then((result) => {
      if (!isMounted) return;
      if (result.status === 'matched') {
        setSelectedLocation(toSelectedLocation(result.match.city, 'gps'));
        return;
      }
      setInitialLocationResolved();
    });

    return () => {
      isMounted = false;
    };
  }, [hasHydrated, initialLocationResolved, setInitialLocationResolved, setSelectedLocation]);
}
