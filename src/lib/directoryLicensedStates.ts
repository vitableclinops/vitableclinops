import { parseLocalDate } from '@/lib/utils';

export function mergeDirectoryLicensedStates(...sources: (Iterable<string> | undefined)[]): string[] {
  return [...new Set(sources.flatMap(source => [...(source ?? [])]).map(s => s.trim().toUpperCase()).filter(Boolean))].sort();
}

/** Saved state selections are inventory, not proof of licensure or EHR activity. */
export function localDirectoryStateMap(
  selections: { provider_id: string; state_abbreviation: string }[],
  licenses: { profile_id: string; state_abbreviation: string; status: string | null; expiration_date: string | null; issue_date: string | null }[],
  today = new Date(),
) {
  const map = new Map<string, Set<string>>();
  const add = (id: string, state: string) => {
    if (!id || !state?.trim()) return;
    const states = map.get(id) ?? new Set<string>();
    states.add(state.trim().toUpperCase());
    map.set(id, states);
  };
  for (const s of selections) add(s.provider_id, s.state_abbreviation);
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  for (const l of licenses) {
    if (!['active', 'verified'].includes((l.status ?? '').toLowerCase())) continue;
    if (l.expiration_date && parseLocalDate(l.expiration_date.slice(0, 10)) < day) continue;
    if (l.issue_date && parseLocalDate(l.issue_date.slice(0, 10)) > day) continue;
    add(l.profile_id, l.state_abbreviation);
  }
  return map;
}