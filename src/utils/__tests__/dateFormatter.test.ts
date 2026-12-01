import { describe, it, expect, vi } from 'vitest';
import { relativeDay, formatDateShort, formatDayShort } from '../dateFormatter';

describe('date formatter', () => {
  const today = new Date('2026-12-01T12:00:00');
  const isoToday = '2026-12-01';
  const isoTomorrow = '2026-12-02';
  const isoLater = '2026-12-05';

  it('labels today, tomorrow, and weekday', () => {
    vi.useFakeTimers();
    vi.setSystemTime(today);
    expect(relativeDay(isoToday)).toBe('Today');
    expect(relativeDay(isoTomorrow)).toBe('Tomorrow');
    expect(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']).toContain(
      relativeDay(isoLater)
    );
    vi.useRealTimers();
  });

  it('formats day and date strings', () => {
    expect(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri']).toContain(
      formatDayShort(isoTomorrow)
    );
    expect(formatDateShort(isoLater)).toContain('Dec');
  });
});
