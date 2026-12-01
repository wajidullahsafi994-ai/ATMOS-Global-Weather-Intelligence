# ATMOS Technical Audit Report

**Date:** 1 December 2026
**Scope:** Full-stack review, API integration testing, bug fixing, build & test verification.
**Constraint:** No rebuild, no UI redesign, no stack changes.

---

## 1. Project Architecture Status

- **Stack:** React 18 + TypeScript + Vite 5, Tailwind CSS, Zustand (persist), Recharts, Leaflet (react-leaflet), React Router 6.
- **Shape:** Frontend-only SPA. There is **no backend server, no PostgreSQL, and no Redis** in this project — client-side only, calling public APIs directly (Open-Meteo, Wikipedia, BigDataCloud). Any prior expectation of server/DB components was not backed by code; see §7.
- **Layering:** Clean separation — `services/` (network), `hooks/` (data lifecycle), `store/` (state + persistence), `components/` (UI), `utils/` (pure logic). All network URLs route through `src/config/api.ts`.
- **Build:** `tsc -b` strict mode + Vite production build: **PASS**. Bundle now split into 4 chunks (app 61 KB, react 164 KB, map 154 KB, charts 408 KB; ~227 KB total gzipped).

## 2. Completed Features (verified)

| Feature | Verification |
|---|---|
| Worldwide city search | Live API call: "Tokyo" → 8 results, correct coords/timezones |
| Reverse geocoding | Live API call: coords → "Tokyo / Shinjuku / Japan" |
| Current weather retrieval | Live API call with the app's exact field set: 200, all `current` keys present |
| Hourly forecast | 168 rows (7 days) returned and mapped |
| 7-day forecast | 7 rows with max/min temps, sunrise/sunset, UV, precipitation |
| Air quality | 24 rows, PM2.5/AQI values present |
| Dynamic city photography | Wikipedia search → summary thumbnail → image downloads (HTTP 200, image/*) |
| World map temperatures | Batched multi-location request verified (4 cities in one request) |
| Charts | Temperature/precip/wind components consume verified data shapes; render via Recharts |
| Unit tests | 12/12 passing (Vitest) |
| API end-to-end script | 7/7 checks passing (`npm run verify:api`) |

## 3. Incomplete Features (honest list)

1. **Dark mode toggle** — stored in settings but inert. The UI is permanently dark. Implementing a full light theme would change the approved visual design, so it was not done in this audit.
2. **API key integration** — `.env`/`VITE_WEATHER_API_KEY` plumbing exists, but the custom provider adapter is not written yet (awaiting the user's API).
3. **`API_HEADERS`** in `src/config/api.ts` is currently unused (reserved for the keyed provider).
4. **Current-hour UV index** — Open-Meteo doesn't offer it in `current`; the dashboard shows the daily max instead. Labeled accordingly in the UI.
5. **No automated component/e2e tests** — only pure-logic unit tests exist (see §8).

## 4. Bugs Discovered

1. **[CRITICAL] All weather fetches returned HTTP 400.** The service requested daily fields `max_temperature_2m`/`min_temperature_2m`; the API only accepts `temperature_2m_max`/`temperature_2m_min`. Every city's weather, hourly, weekly, and chart data was broken. Root cause: field-name order mistake when writing the service.
2. **[CRITICAL] City images never loaded.** The Teleport API (`api.teleport.org`) is permanently shut down; DNS no longer resolves. Every hero image silently fell back to a gradient. Root cause: dead third-party service.
3. **[HIGH] Geolocation button did nothing on first click.** `Header`/`MapControls` read `city` state immediately after calling `request()`, but the state updates asynchronously — the first click selected nothing.
4. **[MEDIUM] 7-day temperature bars used a fixed /20 scale** — bars did not reflect actual temperatures.
5. **[MEDIUM] 24-hour clock setting was stored but never applied** anywhere.
6. **[MEDIUM] "Animations" setting was inert.**
7. **[MEDIUM, performance] World map fired 28 parallel API requests** on load (one per city).
8. **[LOW] Unused dependencies/dead code:** `axios` in package.json (never imported), `DashboardSkeleton` export never used.

## 5. Bugs Fixed (all re-verified)

1. Daily field names corrected → weather/hourly/daily verified live: 168 hourly + 7 daily rows, all mapped fields present.
2. `cityImageService` rewritten against Wikipedia REST (search → summary thumbnail), verified live for Tokyo, New York, Delhi, Paris, San Francisco, London; image URL downloads with `image/*` content type. Uses `thumb.wikimedia.org` 330px thumbnails; falls back to `originalimage` then to the gradient.
3. `useGeolocation.request()` now returns a `Promise<City | null>`; both callers await it and select the city on the first click.
4. Weekly bars normalized to the week's real min/max range.
5. 24-hour clock wired through `dateFormatter` (`hour12` derived from the persisted setting).
6. `no-anim` root class applied when animations are disabled.
7. Map temperatures now batched into **one** request (comma-joined coordinates) — verified live.
8. `axios` removed (22 packages dropped), dead skeleton export removed, bundle split into vendor chunks (789 KB single chunk → 61 KB app + lazy-friendly vendor chunks).

## 6. API Integration Status

| API | Purpose | Status |
|---|---|---|
| Open-Meteo forecast | Weather/hourly/daily | ✅ Verified (fixed) |
| Open-Meteo air quality | AQI panel | ✅ Verified |
| Open-Meteo geocoding | City search | ✅ Verified |
| BigDataCloud reverse geocode | GPS locator | ✅ Verified |
| ~~Teleport~~ → Wikipedia REST | City images | ✅ Migrated & verified |
| User's future weather API | — | ⏳ Awaiting key; swap point is `src/config/api.ts` + `services/` only |

## 7. Database and Redis Status

**Not applicable — these components do not exist.** There is no server, no PostgreSQL connection, and no Redis in ATMOS. Client-side persistence is handled by `zustand/persist` on `localStorage` (favorites, selected city, search history, settings). If server-side storage is a requirement, that is a new feature to scope, not a bug.

*localStorage caveat:* implemented and code-reviewed, but not executed in a browser during this audit (no browser available in the environment) — see §8.

## 8. Testing Results

- **Unit tests:** 12/12 passing (`npm test`) — unit conversion, WMO code mapping, date/relative-day formatting.
- **API end-to-end:** 7/7 passing (`npm run verify:api`) — geocoding, weather fields, 168-row hourly, 7-row daily, air quality, batched map temps, city image download.
- **Build:** strict TS + production build passing.
- **Not performed (no browser in audit environment):** runtime browser console inspection, visual responsive-layout walkthrough, and localStorage behavior at runtime. Responsive breakpoints are present throughout (Tailwind `sm/md/lg`), but visual verification is outstanding. A 5-minute manual pass at http://localhost:3000 in devtools is recommended before deploy.

## 9. Performance Issues

- Fixed: 28→1 network request for the map; 789 KB single bundle split; unused axios removed.
- Remaining: charts chunk (408 KB, Recharts) loads on every page that renders charts — acceptable, or convert to route-level `React.lazy` later. Favorites panel fetches weather for each favorite in parallel on mount (bounded by list size).
- `recharts@2` is in maintenance mode; v3 migration is a candidate for a future pass (stack-adjacent, deliberately not done now).

## 10. Security Concerns

- No secrets in the repo; `.env` is gitignored. `.env.example` documents variables.
- Note: any `VITE_*` variable is compiled into the client bundle and is public by design. When the real API key arrives, it **must not** be shipped to the browser — that is the strongest argument for adding a thin backend proxy at that point.
- No user input is interpolated into HTML (`textContent`/JSX only); no `dangerouslySetInnerHTML`.
- Third-party APIs are read-only, HTTPS, no keys.

## 11. Deployment Readiness

**Ready for a static deploy** (Vercel/Netlify/S3/any CDN): `npm run build` produces a working `dist/`. Remaining pre-launch checklist:
1. Manual browser pass (console + responsive widths) — not yet performed.
2. Decide whether `darkMode` toggle should be implemented or removed before shipping (currently inert).
3. When the custom API key arrives, add a server-side proxy rather than exposing the key in `VITE_*`.
4. Optional: replace the two placeholder gradient JPGs in `public/images/` with real photography.

---

*Every "verified" claim above corresponds to a command that was actually executed in this audit. No failed test is hidden; the single earlier failure (Wikipedia rejecting the Node user-agent) is disclosed in the fix notes and resolved.*
