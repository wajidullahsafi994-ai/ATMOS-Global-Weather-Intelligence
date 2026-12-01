import { API_CONFIG } from '../config/api';
import { City } from '../types/city';

/**
 * City hero images via the Wikipedia REST API (free, no key).
 *
 * History: the original implementation used api.teleport.org, which shut
 * down — every lookup failed and callers silently got the gradient
 * fallback. This implementation uses the Wikipedia search + summary
 * endpoints, which were live-tested during the audit (Nov 2026).
 *
 * Flow: search "<city>, <country>" -> take top page -> read thumbnail
 * (330px, right-sized for cards) or original image from the summary.
 */

const WIKI_SEARCH = API_CONFIG.cityImageSearchUrl;
const WIKI_SUMMARY = API_CONFIG.cityImageSummaryUrl;

interface WikiSearchPage {
  title: string;
  thumbnail?: { url: string };
}

interface WikiSearchResponse {
  pages: WikiSearchPage[];
}

interface WikiSummaryResponse {
  thumbnail?: { source: string };
  originalimage?: { source: string };
}

export async function fetchCityImageUrl(city: City): Promise<string | null> {
  try {
    const query = [city.name, city.country].filter(Boolean).join(', ');
    const searchRes = await fetch(
      `${WIKI_SEARCH}?q=${encodeURIComponent(query)}&limit=1`,
      { headers: { Accept: 'application/json' } }
    );
    if (!searchRes.ok) return null;
    const search = (await searchRes.json()) as WikiSearchResponse;

    const title = search.pages?.[0]?.title;
    if (!title) return null;

    const summaryRes = await fetch(
      `${WIKI_SUMMARY}/${encodeURIComponent(title)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!summaryRes.ok) return null;
    const summary = (await summaryRes.json()) as WikiSummaryResponse;

    // 330px thumbnail is plenty for card heroes and loads fast.
    // Fall back to the original only when a thumbnail is missing.
    return summary.thumbnail?.source ?? summary.originalimage?.source ?? null;
  } catch {
    return null;
  }
}

/** Small in-memory cache to avoid re-fetching images for favorites. */
const cache = new Map<string, string | null>();

export const cachedCityImage = async (city: City): Promise<string | null> => {
  const key = `${city.id}:${city.name}`;
  if (cache.has(key)) return cache.get(key) ?? null;
  const url = await fetchCityImageUrl(city);
  cache.set(key, url);
  return url;
};
