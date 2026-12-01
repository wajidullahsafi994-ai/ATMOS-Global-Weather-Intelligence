/**
 * End-to-end API verification for ATMOS.
 * Issues the exact requests the service layer builds and validates
 * the response shape the app consumes. Run: node scripts/verify-api.mjs
 */

const WEATHER = 'https://api.open-meteo.com/v1/forecast';
const AIR = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const WIKI_SEARCH = 'https://en.wikipedia.org/w/rest.php/v1/search/page';
const WIKI_SUMMARY = 'https://en.wikipedia.org/api/rest_v1/page/summary';

const results = [];
const check = (name, ok, detail) => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

async function main() {
  // 1. Geocoding
  try {
    const geo = await (await fetch(`${GEO}?name=London&count=8&language=en&format=json`)).json();
    const london = geo.results?.[0];
    check(
      'Geocoding returns London',
      london?.name === 'London' && !!london.latitude && !!london.timezone
    );
  } catch (e) {
    check('Geocoding returns London', false, e.message);
  }

  // 2. Weather (exact field set from src/services/weatherService.ts)
  try {
    const params = new URLSearchParams({
      latitude: '51.5072',
      longitude: '-0.1275',
      timezone: 'auto',
      current: 'temperature_2m,apparent_temperature,relativehumidity_2m,surface_pressure,windspeed_10m,winddirection_10m,windgusts_10m,weathercode,is_day,precipitation,cloudcover,visibility',
      hourly: 'temperature_2m,apparent_temperature,precipitation_probability,precipitation,windspeed_10m,weathercode,is_day',
      daily: 'weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,windspeed_10m_max',
      forecast_days: '7',
    });
    const res = await fetch(`${WEATHER}?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    const w = await res.json();
    check(
      'Weather current fields present',
      typeof w.current.temperature_2m === 'number' &&
        typeof w.current.humidityFallback === 'undefined' &&
        typeof w.current.relativehumidity_2m === 'number' &&
        typeof w.current.visibility === 'number'
    );
    check('Hourly forecast: 168 rows', w.hourly.time.length === 168);
    check(
      'Daily forecast: 7 rows with max/min renamed fields',
      w.daily.time.length === 7 &&
        typeof w.daily.temperature_2m_max[0] === 'number' &&
        typeof w.daily.temperature_2m_min[0] === 'number'
    );
  } catch (e) {
    check('Weather current fields present', false, e.message);
  }

  // 3. Air quality
  try {
    const a = await (await fetch(
      `${AIR}?latitude=51.5072&longitude=-0.1275&hourly=pm10,pm2_5,european_aqi,us_aqi,ozone,nitrogen_dioxide&forecast_days=1&timezone=auto`
    )).json();
    check('Air quality returns 24 rows', a.hourly.time.length === 24 && typeof a.hourly.pm2_5[0] === 'number');
  } catch (e) {
    check('Air quality returns 24 rows', false, e.message);
  }

  // 4. Bulk temperatures (world map, single batched request)
  try {
    const lats = [40.71, 51.51, -33.87, 35.68].join(',');
    const lons = [-74.01, -0.13, 151.21, 139.69].join(',');
    const b = await (await fetch(`${WEATHER}?latitude=${lats}&longitude=${lons}&current=temperature_2m`)).json();
    const list = Array.isArray(b) ? b : [b];
    check('Bulk temperatures: 4 cities, one request', list.length === 4 && list.every(x => typeof x.current.temperature_2m === 'number'));
  } catch (e) {
    check('Bulk temperatures: 4 cities, one request', false, e.message);
  }

  // 5. City image (Wikipedia search -> summary thumbnail)
  try {
    const s = await (await fetch(`${WIKI_SEARCH}?q=London&limit=1`, { headers: { Accept: 'application/json', 'User-Agent': 'ATMOS-weather/1.0 (https://github.com; contact: dev)' } })).json();
    const title = s.pages?.[0]?.title;
    const sum = await (await fetch(`${WIKI_SUMMARY}/${encodeURIComponent(title)}`, { headers: { Accept: 'application/json', 'User-Agent': 'ATMOS-weather/1.0 (https://github.com; contact: dev)' } })).json();
    const img = sum.thumbnail?.source;
    let fetchOk = false;
    if (img) {
      const r = await fetch(img);
      fetchOk = r.ok && (r.headers.get('content-type') || '').startsWith('image/');
    }
    check('City image resolves and downloads', !!title && fetchOk, title);
  } catch (e) {
    check('City image resolves and downloads', false, e.message);
  }

  const failed = results.filter(r => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
}

main();
