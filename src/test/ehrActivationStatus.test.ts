import { describe, expect, it } from 'vitest';
import { ehrSourcedActivationStatus } from '@/lib/ehrActivationStatus';

const coverage = { pulledAt: '2026-12-15T12:00:00Z', statesByProfile: new Map([['p1', ['PA']]]) };

describe('EHR-sourced activation status', () => {
  it('is active only where the EHR shows the provider active', () => {
    expect(ehrSourcedActivationStatus('inactive', 'p1', 'PA', coverage)).toBe('active');
    expect(ehrSourcedActivationStatus(undefined, 'p1', 'PA', coverage)).toBe('active');
    expect(ehrSourcedActivationStatus('active', 'p1', 'TX', coverage)).toBe('inactive');
    expect(ehrSourcedActivationStatus('active', 'unmatched', 'PA', coverage)).toBe('inactive');
  });
  it('keeps saved requests visible', () => {
    expect(ehrSourcedActivationStatus('activation_requested', 'p1', 'TX', coverage)).toBe('activation_requested');
    expect(ehrSourcedActivationStatus('deactivation_requested', 'p1', 'PA', coverage)).toBe('deactivation_requested');
    expect(ehrSourcedActivationStatus('deactivated', 'p1', 'TX', coverage)).toBe('deactivated');
  });
  it('falls back to the saved status when no EHR snapshot is readable', () => {
    expect(ehrSourcedActivationStatus('active', 'p1', 'TX', null)).toBe('active');
    expect(ehrSourcedActivationStatus('active', 'p1', 'TX', { pulledAt: null, statesByProfile: new Map() })).toBe('active');
  });
});
