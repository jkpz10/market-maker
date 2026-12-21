import rawCatalog from './philippines.json';
import type { LocationCatalog, LocationCity, LocationRegion, SelectedLocation } from '../types';

export const locationCatalog: LocationCatalog = rawCatalog;

export const defaultCity = locationCatalog.cities.find((city) => city.geonamesId === 1721080);

if (!defaultCity) {
  throw new Error('GeoNames location catalog is missing the Cagayan de Oro fallback city.');
}

export const defaultSelectedLocation = toSelectedLocation(defaultCity, 'manual');

export function toSelectedLocation(
  city: LocationCity,
  selectionMethod: SelectedLocation['selectionMethod'],
): SelectedLocation {
  return {
    cityId: city.id,
    city: city.name,
    regionId: city.regionId,
    region: city.regionName,
    province: city.province,
    country: locationCatalog.country.name,
    countryCode: locationCatalog.country.iso2,
    timeZone: city.timeZone,
    selectionMethod,
  };
}

export function findRegion(regionId: string): LocationRegion | undefined {
  return locationCatalog.regions.find((region) => region.id === regionId);
}

export function findCity(cityId: string): LocationCity | undefined {
  return locationCatalog.cities.find((city) => city.id === cityId);
}
