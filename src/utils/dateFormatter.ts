import { useSettingsStore } from '../store/settingsStore';

/** Reads the persisted clock preference without re-rendering. */
const hourOptions = (): { hour12: boolean } => ({
  hour12: !useSettingsStore.getState().use24Hour,
});

export const formatHour = (iso: string): string =>
  new Date(iso).toLocaleTimeString([], { hour: '2-digit', ...hourOptions() });

export const formatDayShort = (iso: string): string =>
  new Date(iso).toLocaleDateString([], { weekday: 'short' });

export const formatDateLong = (iso: string): string =>
  new Date(iso).toLocaleDateString([], {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export const formatDateShort = (iso: string): string =>
  new Date(iso).toLocaleDateString([], { day: 'numeric', month: 'short' });

export const formatCurrentTime = (timezone: string): string =>
  new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: timezone,
    ...hourOptions(),
  });

export const relativeDay = (iso: string): string => {
  const date = new Date(iso);
  const today = new Date();
  const diffDays = Math.round(
    (new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() -
      new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) /
      86400000
  );
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return formatDayShort(iso);
};
