import * as Location from 'expo-location';
import { locationCatalog } from '../data/locationCatalog';
import { findNearestCity } from './nearestCity';
import type { NearestCityMatch } from '../types';

export type CurrentLocationResult =
  | { status: 'matched'; match: NearestCityMatch }
  | { status: 'permission-denied' }
  | { status: 'no-nearby-city' }
  | { status: 'unavailable' };

export async function detectCurrentCity(): Promise<CurrentLocationResult> {
  try {
    const existingPermission = await Location.getForegroundPermissionsAsync();
    const permission = existingPermission.granted
      ? existingPermission
      : await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) return { status: 'permission-denied' };

    const lastKnown = await Location.getLastKnownPositionAsync();
    const now = Date.now();
    const lastKnownIsRecent =
      lastKnown !== null &&
      lastKnown.timestamp <= now &&
      now - lastKnown.timestamp <= 5 * 60 * 1000;
    const position = lastKnownIsRecent
      ? lastKnown
      : await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const match = findNearestCity(
      position.coords.latitude,
      position.coords.longitude,
      locationCatalog.cities,
    );
    if (!match) return { status: 'no-nearby-city' };
    return { status: 'matched', match };
  } catch {
    return { status: 'unavailable' };
  }
}
