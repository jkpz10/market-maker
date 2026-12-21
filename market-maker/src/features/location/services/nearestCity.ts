import type { LocationCity, NearestCityMatch } from '../types';

export const MAX_CITY_MATCH_DISTANCE_KM = 40;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function distanceKilometers(
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number,
): number {
  const earthRadiusKm = 6371;
  const latitudeDelta = toRadians(latitudeB - latitudeA);
  const longitudeDelta = toRadians(longitudeB - longitudeA);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(latitudeA)) *
      Math.cos(toRadians(latitudeB)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(haversine));
}

export function findNearestCity(
  latitude: number,
  longitude: number,
  cities: readonly LocationCity[],
  maximumDistanceKilometers = MAX_CITY_MATCH_DISTANCE_KM,
): NearestCityMatch | null {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;

  let nearest: NearestCityMatch | null = null;
  for (const city of cities) {
    const distance = distanceKilometers(latitude, longitude, city.latitude, city.longitude);
    if (!nearest || distance < nearest.distanceKilometers) {
      nearest = { city, distanceKilometers: distance };
    }
  }

  if (!nearest || nearest.distanceKilometers > maximumDistanceKilometers) return null;
  return nearest;
}
