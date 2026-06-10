# Berlin Vintage Walks

A self-guided **vintage fashion & thrift walking tour of Berlin** as an offline-first PWA,
built for an early-December trip. Five walks, ~50 researched stops, story chapters, a
day planner built around Berlin's Sunday inversion (shops shut ↔ flea markets open), and
per-walk offline map download.

## The walks

| Walk | Area | Best day |
|---|---|---|
| Mitte → Prenzlauer Berg | Scheunenviertel boutiques → Kastanienallee → Oderberger Str. | Mon–Sat (Tue: 20%-off happy hours) |
| Friedrichshain | Humana Kaufhaus → Boxhagener Kiez → RAW-Gelände | Saturday |
| Kreuzberg | Bergmannkiez → Oranienstraße/SO36 → Wrangelkiez | Mon–Sat |
| Canal → Neukölln | Graefekiez → Maybachufer → Weserstraße → Flughafenstr. → Schillerkiez | Thu–Sat (Fri: Turkish Market) |
| Sunday Markets | Arkonaplatz → Mauerpark → Lucia Christmas market | Sunday only |

## Using it on an iPhone

1. Deploy to any HTTPS host (GitHub Pages works — see below) and open the URL in Safari.
2. Share → **Add to Home Screen**. It launches fullscreen like an app.
3. Open the **Offline** tab on Wi-Fi and download the map tiles for each walk (~17 MB total).
4. Everything — maps, stories, addresses, your visited checklist — then works in flight mode.

## Deploying

Merge to `main` and enable **Settings → Pages → Source: GitHub Actions** once; the included
workflow (`.github/workflows/pages.yml`) publishes on every push to `main`. All paths are
relative, so it works from the `/berlin-vintage-thrift/` subpath unchanged.

## Tech notes

- No build step: vanilla JS + vendored Leaflet 1.9.4, OSM raster tiles.
- Service worker: **versioned** shell cache (bump `SHELL_VERSION` in `sw.js` on every content
  change) + **unversioned** tile cache, so app updates never re-download maps.
- One code path for tile caching: the SW fetch handler caches tiles whether they come from
  live panning or the Offline tab's prefetch pool.
- Content lives in `js/data.js`. Research provenance and "re-verify before you fly" list in
  `research/NOTES.md`. Pins are placed to building/block accuracy; the street address is the
  source of truth.
- Hermetic test affordance: `localStorage['bvw-tile-base']` overrides the tile server origin.
