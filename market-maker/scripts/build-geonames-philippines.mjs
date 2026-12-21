import { readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const sourcePath = process.argv[2];

if (!sourcePath) {
  throw new Error('Usage: node scripts/build-geonames-philippines.mjs /path/to/PH.txt');
}

const source = await readFile(resolve(sourcePath), 'utf8');
const rows = source
  .trimEnd()
  .split('\n')
  .map((line) => line.split('\t'));
const cityPointsByAdmin3 = new Map();
const currentRegionNames = new Map([['14', 'Bangsamoro Autonomous Region in Muslim Mindanao']]);
const provincesByCode = new Map(
  rows
    .filter((fields) => fields[6] === 'A' && fields[7] === 'ADM2')
    .map((fields) => [`${fields[10]}.${fields[11]}`, fields[1].replace(/^Province of /i, '')]),
);

for (const fields of rows) {
  const [
    id,
    name,
    ,
    ,
    latitude,
    longitude,
    featureClass,
    featureCode,
    ,
    ,
    ,
    ,
    admin3Code,
    ,
    population,
    ,
    ,
    timeZone,
  ] = fields;
  if (featureClass !== 'P' || !['PPLA3', 'PPLA4'].includes(featureCode) || !admin3Code) continue;
  cityPointsByAdmin3.set(admin3Code, {
    id: `geonames:${id}`,
    name,
    latitude: Number(latitude),
    longitude: Number(longitude),
    population: Number(population) || 0,
    timeZone: timeZone || 'Asia/Manila',
  });
}

const regions = rows
  .filter((fields) => fields[6] === 'A' && fields[7] === 'ADM1')
  .map((fields) => ({
    id: `PH:${fields[10]}`,
    geonamesId: Number(fields[0]),
    name: currentRegionNames.get(fields[10]) ?? fields[1].replace(/^Region of /i, ''),
    code: fields[10],
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const citiesById = new Map();
for (const fields of rows) {
  const [
    geoNameId,
    name,
    ,
    ,
    latitude,
    longitude,
    featureClass,
    featureCode,
    ,
    ,
    admin1Code,
    ,
    admin3Code,
    ,
    population,
    ,
    ,
    timeZone,
  ] = fields;
  const isMunicipality = featureClass === 'A' && featureCode === 'ADM3';
  const isStandaloneCity = featureClass === 'P' && ['PPLA', 'PPLA2', 'PPLC'].includes(featureCode);
  if (!isMunicipality && !isStandaloneCity) continue;

  const region = regions.find((item) => item.code === admin1Code);
  if (!region) continue;

  const admin3Point = admin3Code ? cityPointsByAdmin3.get(admin3Code) : undefined;
  const city = {
    id: isMunicipality ? `geonames:${geoNameId}` : `geonames:${geoNameId}`,
    geonamesId: Number(geoNameId),
    name: admin3Point?.name ?? name.replace(/^(City|Municipality) of /i, ''),
    regionId: region.id,
    regionName: region.name,
    province: fields[11] ? (provincesByCode.get(`${admin1Code}.${fields[11]}`) ?? null) : null,
    provinceCode: fields[11] ? `${admin1Code}.${fields[11]}` : null,
    latitude: admin3Point?.latitude ?? Number(latitude),
    longitude: admin3Point?.longitude ?? Number(longitude),
    population: admin3Point?.population ?? (Number(population) || 0),
    timeZone: admin3Point?.timeZone ?? timeZone ?? 'Asia/Manila',
  };
  citiesById.set(city.id, city);
}

const normalizedName = (name) =>
  name
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(/^(city|municipality) of\s+/i, '')
    .replace(/\s+(city|municipality)$/i, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const deduplicatedCities = new Map();
for (const city of citiesById.values()) {
  const key = `${city.regionId}|${city.provinceCode ?? ''}|${normalizedName(city.name)}`;
  const existing = deduplicatedCities.get(key);
  const preferred = city.geonamesId === 1721080;
  const existingPreferred = existing?.geonamesId === 1721080;
  if (
    !existing ||
    (preferred && !existingPreferred) ||
    (!existingPreferred && city.population > existing.population)
  ) {
    deduplicatedCities.set(key, city);
  }
}

const catalog = {
  country: { id: 'PH', name: 'Philippines', iso2: 'PH' },
  source: {
    name: 'GeoNames',
    file: basename(sourcePath),
    downloadedAt: new Date().toISOString().slice(0, 10),
    license: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    attribution: 'GeoNames (https://www.geonames.org), CC BY 4.0',
    sourceUrl: 'https://download.geonames.org/export/dump/PH.zip',
  },
  regions,
  cities: [...deduplicatedCities.values()].sort((a, b) => a.name.localeCompare(b.name)),
};

const outputPath = resolve(scriptDirectory, '../src/features/location/data/philippines.json');
await writeFile(outputPath, `${JSON.stringify(catalog)}\n`);
console.log(
  `Wrote ${catalog.regions.length} regions and ${catalog.cities.length} cities to ${outputPath}`,
);
