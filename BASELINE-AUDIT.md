# ATMOS AURA - Baseline Audit
**Date:** December 1, 2026  
**Purpose:** Document current state before ATMOS AURA Field Station redesign

## Current Production Build Metrics

### Bundle Sizes (Compressed)
- **Initial JS:** 24.32 kB (index) + 53.46 kB (react) = **77.78 kB gzipped**
- **CSS:** 13.14 kB gzipped
- **Charts bundle:** 110.31 kB gzipped (lazy loaded)
- **Map bundle:** 45.09 kB gzipped (lazy loaded)
- **Total initial:** ~91 kB gzipped

### Build Performance
- Build time: 10.69s
- Modules transformed: 2,914
- Code splitting: ✅ Charts and map are separate chunks

## Current Working Features
✅ City search with autocomplete  
✅ Weather data from Open-Meteo API  
✅ 6 pages: Dashboard, Forecast, World Map, Explore World, Favorites, Settings  
✅ Temperature unit conversion (Celsius/Fahrenheit)  
✅ Wind unit conversion (km/h, mph, m/s)  
✅ 24-hour clock toggle  
✅ Dark/Light mode toggle  
✅ Animations toggle  
✅ Search history (10 entries max)  
✅ Favorites persistence  
✅ Lazy-loaded map (Leaflet + React-Leaflet)  
✅ Lazy-loaded charts (Recharts)  

## Missing Features (per new spec)
❌ **Air Quality page** (7th page required)  
❌ AUTO theme mode (city-based sunrise/sunset)  
❌ Proper ATMOS AURA design system (editorial serif, specific color palette)  
❌ City photo heroes with proper attribution  
❌ Radar preview on dashboard  
❌ 48-hour vs 7-day forecast toggle  
❌ World map playback controls  
❌ Reduced motion setting  
❌ Data source attributions in Settings  

## Current Theme Colors (to be replaced)
**Current Light:**
- Background: sky-100 to blue-50 gradient
- Surfaces: white with blur
- Text: gray-800

**Current Dark:**
- Background: slate-900 to slate-800 gradient
- Surfaces: slate-800
- Text: slate-100
- Accent: atmos-500 (blue)

**Required ATMOS AURA Night:**
- Background: #0C141E
- Surfaces: #142230
- Text: #F5F2E9
- Borders: #304251
- Accent: #F2B365

**Required ATMOS AURA Day:**
- Background: #EFECE4
- Surfaces: #FAF8F2
- Text: #182532
- Borders: #CECFC8
- Accent: #28685D (teal)

## Route Structure
Current routes:
- `/` - Dashboard
- `/forecast` - Forecast
- `/world-map` - World Map
- `/explore` - Explore World
- `/favorites` - Favorites
- `/settings` - Settings

**Missing:** `/air-quality` (to be added)

## Performance Notes
- Initial bundle under target (77.78 kB < 200 kB compressed) ✅
- Charts properly code-split ✅
- Map properly code-split ✅
- No hero images currently (need to add with <150 KB budget)
- No field performance data available (lab only)

## Tech Stack Confirmed
- **Frontend:** React 18.3.1, TypeScript, Vite 5.4.21
- **Styling:** Tailwind CSS 3.4.1
- **State:** Zustand 5.0.2 with persistence
- **Router:** React Router 7.1.1
- **Charts:** Recharts 2.15.0 (lazy loaded)
- **Maps:** Leaflet 1.9.4, React-Leaflet 4.2.1 (lazy loaded)
- **Icons:** Lucide React 0.468.0
- **APIs:**
  - Weather: Open-Meteo (free, no key)
  - Geocoding: Open-Meteo
  - Air Quality: Open-Meteo (not yet implemented)
  - Photos: Pexels (key needed)
  - Maps: TomTom (key: AQ.Ab8RN6...)

## Next Steps
1. ✅ Baseline documented
2. Update Tailwind config with ATMOS AURA color tokens
3. Update base styles (serif headings, proper backgrounds)
4. Fix theme system for AUTO mode
5. Build shared shell matching spec
6. Redesign all 6 existing pages
7. Create Air Quality page (new)
8. Add mobile responsiveness
9. Performance optimization
10. Verification testing
