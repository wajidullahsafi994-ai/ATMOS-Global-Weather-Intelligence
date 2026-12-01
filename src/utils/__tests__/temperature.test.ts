import { describe, it, expect } from 'vitest';
import {
  celsiusToFahrenheit,
  displayTemperature,
  formatTemperature,
  displayWind,
  kmhToMs,
  windDirectionLabel,
} from '../temperature';

describe('temperature utils', () => {
  it('converts celsius to fahrenheit', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });

  it('displays rounded temperatures per unit', () => {
    expect(displayTemperature(21.4, 'celsius')).toBe(21);
    expect(displayTemperature(21.4, 'fahrenheit')).toBe(71);
  });

  it('formats with degree symbol', () => {
    expect(formatTemperature(25, 'celsius')).toBe('25°');
    expect(formatTemperature(25, 'fahrenheit')).toBe('77°');
  });

  it('converts wind units', () => {
    expect(displayWind(36, 'kmh')).toBe(36);
    expect(displayWind(36, 'mph')).toBe(22);
    expect(Math.round(kmhToMs(36))).toBe(10);
  });

  it('labels wind directions', () => {
    expect(windDirectionLabel(0)).toBe('N');
    expect(windDirectionLabel(90)).toBe('E');
    expect(windDirectionLabel(225)).toBe('SW');
  });
});
