import { describe, expect, it } from 'vitest';
import { offboardingDetailsError, offboardingReasonLabel } from '@/lib/offboarding';

describe('Provider offboarding details', () => {
  it('requires a date offboarded', () => {
    expect(offboardingDetailsError('', 'voluntary_resignation')).toBe('Enter the date offboarded.');
  });

  it('requires one of the two approved reasons', () => {
    expect(offboardingDetailsError('2026-12-17', '')).toBe('Select voluntary resignation or company termination.');
    expect(offboardingDetailsError('2026-12-17', 'other')).toBe('Select voluntary resignation or company termination.');
  });

  it.each(['voluntary_resignation', 'company_termination'] as const)('accepts %s with a date', reason => {
    expect(offboardingDetailsError('2026-12-17', reason)).toBeNull();
  });

  it('shows the saved reason in plain language', () => {
    expect(offboardingReasonLabel('voluntary_resignation')).toBe('Voluntary resignation');
    expect(offboardingReasonLabel('company_termination')).toBe('Company termination');
  });
});
