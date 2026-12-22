import { describe, expect, it } from 'vitest';
import { localDirectoryStateMap, mergeDirectoryLicensedStates } from '@/lib/directoryLicensedStates';
import { providerStateStatusRows, providerStateExportRows } from '@/lib/providerStateExport';

describe('Directory local state inventory', () => {
  it('includes Desire’s saved MI and OR additions alongside Medallion without changing EHR activity', () => {
    const local = localDirectoryStateMap([
      { provider_id: 'desire', state_abbreviation: 'MI' },
      { provider_id: 'desire', state_abbreviation: 'OR' },
    ], []);
    const states = mergeDirectoryLicensedStates(['PA', 'MI'], local.get('desire'));
    expect(states).toEqual(['MI', 'OR', 'PA']);
    expect(providerStateStatusRows({ profession: 'NP' }, states, ['PA'])).toEqual([
      { State: 'MI', Status: 'Inactive' }, { State: 'OR', Status: 'Inactive' }, { State: 'PA', Status: 'Active' },
    ]);
    const rows = providerStateExportRows({ id: 'desire', profession: 'NP' }, states, ['PA'], true,
      { agreements: [], rules: [], decisions: [], authorityEvidence: [], requirementProofs: [], sheetLicenses: [] });
    expect(rows.map(r => r.State)).toEqual(states);
    expect(rows.find(r => r.State === 'MI')?.['Requirements fulfilled']).toBe('No fulfilled requirements confirmed on record');
  });
  it('includes local valid licenses for providers without Medallion and excludes expired or future licenses', () => {
    const license = { profile_id: 'local-only', state_abbreviation: 'WA', status: 'active', expiration_date: '2027-01-01', issue_date: null };
    const map = localDirectoryStateMap([], [license, { ...license, state_abbreviation: 'OH', status: 'verified' },
      { ...license, state_abbreviation: 'TX', expiration_date: '2026-12-21' },
      { ...license, state_abbreviation: 'CA', issue_date: '2027-01-01' },
      { ...license, state_abbreviation: 'FL', status: 'pending' }], new Date(2026, 11, 22));
    expect(mergeDirectoryLicensedStates(map.get('local-only'))).toEqual(['OH', 'WA']);
    expect(map.has('other')).toBe(false);
  });
  it('reflects subsequent saved state changes and deduplicates agency/local/source states', () => {
    expect(mergeDirectoryLicensedStates(['MI'], ['mi', 'OR'], ['WA', 'OR'])).toEqual(['MI', 'OR', 'WA']);
    expect([...localDirectoryStateMap([{ provider_id: 'p', state_abbreviation: 'OR' }], []).get('p')!]).toEqual(['OR']);
  });
});