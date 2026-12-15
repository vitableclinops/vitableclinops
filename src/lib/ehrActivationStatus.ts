/**
 * Active/inactive comes from the EHR coverage feed, not the locally saved
 * activation mark. Saved request states stay visible as workflow, and the
 * saved status is used only when no EHR snapshot could be read.
 */
export function ehrSourcedActivationStatus<T extends string>(
  local: T | null | undefined, profileId: string, state: string,
  coverage: { pulledAt: string | null; statesByProfile: Map<string, string[]> } | null | undefined,
): T | 'active' | 'inactive' {
  if (!coverage?.pulledAt) return local ?? 'inactive';
  if (coverage.statesByProfile.get(profileId)?.includes(state)) return local === 'deactivation_requested' ? local : 'active';
  return !local || local === 'active' ? 'inactive' : local;
}
