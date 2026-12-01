# ATMOS

A beautiful, fast weather experience built with React, TypeScript, Vite, Tailwind CSS, Zustand, Recharts and Leaflet.

## Features

- Live current weather with animated condition-based backgrounds
- 24-hour and 7-day forecasts
- Temperature, precipitation and wind charts
- Dark-themed world weather map with live temperatures for 28 major cities
- City search with history (Open-Meteo geocoding)
- City hero images (Teleport API, with gradient fallback)
- Air quality panel (European AQI)
- Favorites with drag-to-reorder
- Geolocation support
- Settings: °C/°F, wind units, 24-hour clock

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## API

The app uses the free [Open-Meteo](https://open-meteo.com/) API — no key needed.

To plug in your own weather API later:

1. Copy `.env.example` to `.env`
2. Set `VITE_WEATHER_API_KEY` and `VITE_API_PROVIDER=custom`
3. Adapt the fetchers in `src/services/weatherService.ts` (all network calls route through `src/config/api.ts`)

## Build

```bash
npm run build
npm run preview
```
