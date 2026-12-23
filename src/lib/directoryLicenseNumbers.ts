/** Preserve saved numbers as text, including leading zeroes; never infer a number from state or NPI. */
export function directoryLicenseNumbers(
  states: string[],
  records: { state: string | null; license_number: string | null }[],
) {
  return [...new Set(states.map(state => state.trim().toUpperCase()))].sort().map(state => ({
    state,
    numbers: [...new Set(records.filter(record => record.state?.trim().toUpperCase() === state)
      .map(record => record.license_number?.replace(/[\u200B-\u200D\uFEFF]/g, '').trim())
      .filter((number): number is string => !!number))].sort(),
  }));
}