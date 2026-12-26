import { DiscoveredEndingRecord } from '../types/game';

const ENDINGS_STORAGE_KEY = 'terdampar_discovered_endings_v1';
const BEST_DAY_STORAGE_KEY = 'terdampar_best_day_v1';
const MUTE_STORAGE_KEY = 'terdampar_muted_v1';

export function loadDiscoveredEndings(): Record<string, DiscoveredEndingRecord> {
  try {
    const raw = localStorage.getItem(ENDINGS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function recordDiscoveredEnding(endingId: string): {
  records: Record<string, DiscoveredEndingRecord>;
  isNew: boolean;
} {
  const existing = loadDiscoveredEndings();
  const prev = existing[endingId];
  const isNew = !prev;

  const updated: Record<string, DiscoveredEndingRecord> = {
    ...existing,
    [endingId]: {
      id: endingId,
      count: prev ? prev.count + 1 : 1,
      firstDiscoveredAt: prev ? prev.firstDiscoveredAt : new Date().toISOString(),
    },
  };

  try {
    localStorage.setItem(ENDINGS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }

  return { records: updated, isNew };
}

export function clearDiscoveredEndings(): Record<string, DiscoveredEndingRecord> {
  try {
    localStorage.removeItem(ENDINGS_STORAGE_KEY);
    localStorage.removeItem(BEST_DAY_STORAGE_KEY);
  } catch {
    // Ignore
  }
  return {};
}

export function loadBestDay(): number {
  try {
    const raw = localStorage.getItem(BEST_DAY_STORAGE_KEY);
    const num = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(num) ? num : 0;
  } catch {
    return 0;
  }
}

export function saveBestDay(day: number): number {
  const prev = loadBestDay();
  const next = Math.max(prev, day);
  try {
    localStorage.setItem(BEST_DAY_STORAGE_KEY, String(next));
  } catch {
    // Ignore
  }
  return next;
}

export function loadMutedPreference(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveMutedPreference(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
  } catch {
    // Ignore
  }
}
