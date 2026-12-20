export type LocationRegion = {
  id: string;
  geonamesId: number;
  name: string;
  code: string;
};

export type LocationCity = {
  id: string;
  geonamesId: number;
  name: string;
  regionId: string;
  regionName: string;
  province: string | null;
  provinceCode: string | null;
  latitude: number;
  longitude: number;
  population: number;
  timeZone: string;
};

export type SelectedLocation = {
  cityId: string;
  city: string;
  regionId: string;
  region: string;
  province: string | null;
  country: string;
  countryCode: string;
  timeZone: string;
  selectionMethod: 'gps' | 'manual';
};

export type LocationCatalog = {
  country: { id: string; name: string; iso2: string };
  source: {
    name: string;
    file: string;
    downloadedAt: string;
    license: string;
    attribution: string;
    sourceUrl: string;
  };
  regions: LocationRegion[];
  cities: LocationCity[];
};

export type NearestCityMatch = {
  city: LocationCity;
  distanceKilometers: number;
};
