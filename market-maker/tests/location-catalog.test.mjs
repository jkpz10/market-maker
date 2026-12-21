import assert from 'node:assert/strict';
import test from 'node:test';
import locationCatalog from '../src/features/location/data/philippines.json' with { type: 'json' };
import { findNearestCity } from '../src/features/location/services/nearestCity.ts';

test('GeoNames offline catalog has a hierarchical Philippines pilot and CDO fallback', () => {
  assert.equal(locationCatalog.country.iso2, 'PH');
  assert.ok(locationCatalog.regions.length >= 17);
  assert.ok(locationCatalog.cities.length >= 1600);
  assert.ok(locationCatalog.cities.some((city) => city.name === 'Cagayan de Oro'));
  assert.equal(locationCatalog.source.license, 'Creative Commons Attribution 4.0 (CC BY 4.0)');
});

test('maps coordinates to the nearest supported city and rejects distant coordinates', () => {
  const match = findNearestCity(8.48222, 124.64722, locationCatalog.cities);
  assert.equal(match?.city.name, 'Cagayan de Oro');
  assert.equal(findNearestCity(35.6762, 139.6503, locationCatalog.cities), null);
});
