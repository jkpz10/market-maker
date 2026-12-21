# Philippines location catalog

`philippines.json` is a compact, generated subset of the GeoNames `PH.zip` dump for offline mobile use. It contains administrative regions and GeoNames administrative city/municipality records with coordinates, province labels, and IANA timezones. It can also seed a future Supabase `locations` table.

## Source and attribution

- Source: [GeoNames Philippines extract](https://download.geonames.org/export/dump/PH.zip)
- License: Creative Commons Attribution 4.0 (CC BY 4.0)
- Attribution: GeoNames, https://www.geonames.org
- The bundled snapshot was generated on 2026-12-19. GeoNames data is provided as-is and may omit or lag official administrative changes.

## Regenerate

Download `PH.zip`, extract `PH.txt`, then run:

```sh
node scripts/build-geonames-philippines.mjs /path/to/PH.txt
```

The generator intentionally keeps only the Philippines-first region and city/municipality records needed by the app. Keep the source date and attribution with the generated file when refreshing it or importing it into Supabase. Do not persist device coordinates; GPS is used only in memory to find the nearest catalog city.
