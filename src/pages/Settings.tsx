import { ReactNode } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { useWeatherStore } from '../store/weatherStore';
import { TemperatureUnit, WindUnit } from '../types/weather';

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
      {title}
    </h2>
    {children}
  </section>
);

const Toggle = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) => (
  <label className="flex cursor-pointer items-center justify-between py-2">
    <span className="text-sm text-slate-300">{label}</span>
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? 'bg-atmos-500' : 'bg-slate-700'
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
          checked ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  </label>
);

const Settings = () => {
  const {
    temperatureUnit,
    windUnit,
    use24Hour,
    darkMode,
    animationsEnabled,
    setTemperatureUnit,
    setWindUnit,
    setUse24Hour,
    setDarkMode,
    setAnimationsEnabled,
  } = useSettingsStore();

  const searchHistory = useWeatherStore((s) => s.searchHistory);
  const clearSearchHistory = useWeatherStore((s) => s.clearSearchHistory);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold text-white">Settings</h1>

      <Section title="Units">
        <div className="mb-4">
          <p className="mb-2 text-sm text-slate-300">Temperature</p>
          <div className="flex gap-2">
            {(['celsius', 'fahrenheit'] as TemperatureUnit[]).map((u) => (
              <button
                key={u}
                onClick={() => setTemperatureUnit(u)}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                  temperatureUnit === u
                    ? 'bg-atmos-500/20 text-atmos-300'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                °{u === 'celsius' ? 'C' : 'F'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm text-slate-300">Wind speed</p>
          <div className="flex gap-2">
            {(['kmh', 'mph', 'ms'] as WindUnit[]).map((u) => (
              <button
                key={u}
                onClick={() => setWindUnit(u)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  windUnit === u
                    ? 'bg-atmos-500/20 text-atmos-300'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {u === 'kmh' ? 'km/h' : u === 'mph' ? 'mph' : 'm/s'}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Appearance">
        <Toggle label="24-hour clock" checked={use24Hour} onChange={setUse24Hour} />
        <Toggle label="Dark mode" checked={darkMode} onChange={setDarkMode} />
        <Toggle
          label="Animations"
          checked={animationsEnabled}
          onChange={setAnimationsEnabled}
        />
      </Section>

      <Section title="Data">
        <p className="mb-3 text-sm text-slate-400">
          Weather data: <span className="text-slate-200">Open-Meteo</span> (free, no API key).
          To use your own API, set <code className="rounded bg-slate-800 px-1">VITE_WEATHER_API_KEY</code> in
          your <code className="rounded bg-slate-800 px-1">.env</code> file.
        </p>
        <div className="flex items-center justify-between py-2">
          <span className="text-sm text-slate-300">
            Search history ({searchHistory.length} entries)
          </span>
          <button
            onClick={clearSearchHistory}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:text-red-400"
          >
            Clear history
          </button>
        </div>
      </Section>
    </div>
  );
};

export default Settings;
