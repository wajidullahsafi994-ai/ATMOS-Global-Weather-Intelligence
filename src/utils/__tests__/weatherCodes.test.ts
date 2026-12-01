import { describe, it, expect } from 'vitest';
import { conditionFromCode, conditionMeta } from '../weatherCodes';

describe('WMO weather codes', () => {
  it('maps clear sky codes', () => {
    expect(conditionFromCode(0)).toBe('clear');
    expect(conditionFromCode(1)).toBe('clear');
  });

  it('maps precipitation codes', () => {
    expect(conditionFromCode(61)).toBe('rain');
    expect(conditionFromCode(71)).toBe('snow');
    expect(conditionFromCode(95)).toBe('thunderstorm');
    expect(conditionFromCode(56)).toBe('sleet');
  });

  it('maps fog and clouds', () => {
    expect(conditionFromCode(45)).toBe('fog');
    expect(conditionFromCode(3)).toBe('cloudy');
    expect(conditionFromCode(2)).toBe('partly-cloudy');
  });

  it('falls back to clear for unknown codes', () => {
    expect(conditionFromCode(9999)).toBe('clear');
  });

  it('provides label and icon for every condition', () => {
    const conditions = [
      'clear', 'partly-cloudy', 'cloudy', 'fog', 'drizzle',
      'rain', 'snow', 'sleet', 'thunderstorm', 'hail',
    ] as const;
    for (const c of conditions) {
      const meta = conditionMeta(c);
      expect(meta.label.length).toBeGreaterThan(0);
      expect(['sunny', 'cloudy', 'rainy', 'snowy', 'storm']).toContain(meta.icon);
    }
  });
});
