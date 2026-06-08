import type { State, StateWithCount } from '@/types';
import fallbackData from '@/data/indianStatesFallback.json';

// ─── Types matching the countrystatecity.in API ───────────────────────────────

export interface CscState {
  id: number;
  name: string;
  iso2: string;
  country_id: number;
  country_code: string;
  latitude: string;
  longitude: string;
  timezone: string;
}

export interface CscCity {
  id: number | string;
  name: string;
}

// ─── Fallback data (loaded from JSON — never makes a network call) ─────────────

export const INDIAN_STATES_FALLBACK: StateWithCount[] = fallbackData as StateWithCount[];

// ─── Internal helpers ────────────────────────────────────────────────────────

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json() as Promise<T>;
}

// ─── Fetch all Indian states ─────────────────────────────────────────────────

export async function fetchStates(): Promise<CscState[]> {
  return getJson<CscState[]>('/api/states');
}

// ─── Fetch cities (districts) for a given state ISO2 code ────────────────────

export async function fetchCitiesByState(stateIso2: string): Promise<CscCity[]> {
  return getJson<CscCity[]>(`/api/states/${stateIso2}/cities`);
}

// ─── States list — served directly from the local fallback JSON ───────────────
// The fallback already contains correct district counts, iso2, lat/lng, timezone.
// No API calls needed for the overview table — instant load, no waiting.

export async function fetchAllStatesWithDistrictCounts(): Promise<StateWithCount[]> {
  return [...INDIAN_STATES_FALLBACK].sort((a, b) => a.name.localeCompare(b.name));
}

// ─── Fetch a single state detail ─────────────────────────────────────────────
// State metadata comes from the local fallback JSON (instant, no network call).
// Only the cities list hits the API — one targeted request for that state only.

export async function fetchStateWithCities(
  stateIso2: string
): Promise<{ state: StateWithCount; cities: CscCity[] }> {
  const iso = stateIso2.toUpperCase();

  // Resolve state metadata locally — no network call needed
  const stateInfo = INDIAN_STATES_FALLBACK.find(
    (s) => s.iso2.toUpperCase() === iso
  );
  if (!stateInfo) throw new Error(`State with ISO2 "${iso}" not found`);

  // Only one API call: cities for this specific state
  const cities = await fetchCitiesByState(iso);

  return { state: stateInfo, cities };
}

// ─── Legacy export kept for backward compatibility ────────────────────────────

export async function fetchStateWithDistricts(stateIso2: string): Promise<State> {
  const { state, cities } = await fetchStateWithCities(stateIso2);
  return {
    id: state.id,
    name: state.name,
    districts: cities.map((c) => ({ id: Number(c.id), name: c.name })),
  };
}
