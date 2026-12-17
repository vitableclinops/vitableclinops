export const OFFBOARDING_REASON_OPTIONS = [
  { value: 'voluntary_resignation', label: 'Voluntary resignation' },
  { value: 'company_termination', label: 'Company termination' },
] as const;

export type OffboardingReason = typeof OFFBOARDING_REASON_OPTIONS[number]['value'];

export function offboardingReasonLabel(reason: string | null | undefined): string {
  return OFFBOARDING_REASON_OPTIONS.find(option => option.value === reason)?.label ?? 'Not recorded';
}

export function offboardingDetailsError(
  date: string | null | undefined,
  reason: string | null | undefined,
): string | null {
  if (!date) return 'Enter the date offboarded.';
  if (!OFFBOARDING_REASON_OPTIONS.some(option => option.value === reason)) {
    return 'Select voluntary resignation or company termination.';
  }
  return null;
}
