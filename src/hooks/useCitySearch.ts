import { useEffect, useRef, useState } from 'react';
import { searchCities } from '../services/geocodingService';
import { City } from '../types/city';

export const useCitySearch = (query: string, minChars = 2, debounceMs = 300) => {
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    clearTimeout(timer.current);
    if (query.trim().length < minChars) {
      setResults([]);
      setLoading(false);
      setOpen(false);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(async () => {
      try {
        const found = await searchCities(query);
        setResults(found);
        setError(null);
        setOpen(true);
        setHighlightedIndex(found.length ? 0 : -1);
      } catch (err) {
        setError((err as Error).message);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, debounceMs);

    return () => clearTimeout(timer.current);
  }, [query, minChars, debounceMs]);

  return {
    results,
    loading,
    error,
    open,
    setOpen,
    highlightedIndex,
    setHighlightedIndex,
  };
};
