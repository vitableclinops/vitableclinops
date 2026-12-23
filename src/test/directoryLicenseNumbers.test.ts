import { describe, expect, it } from 'vitest';
import { directoryLicenseNumbers } from '@/lib/directoryLicenseNumbers';

describe('Directory license numbers', () => {
  it('includes each source number, deduplicates repeats and preserves leading zeroes', () => {
    expect(directoryLicenseNumbers(['MI', 'OR', 'MI'], [
      { state: 'MI', license_number: '001234' },
      { state: 'mi', license_number: ' 001234 ' },
      { state: 'MI', license_number: '00\u200B1234' },
      { state: 'OR', license_number: 'NP-987' },
      { state: 'OR', license_number: 'RN-456' },
      { state: 'PA', license_number: 'unrelated-state' },
    ])).toEqual([
      { state: 'MI', numbers: ['001234'] },
      { state: 'OR', numbers: ['NP-987', 'RN-456'] },
    ]);
  });
  it('leaves numbers missing for states added without a saved license number', () => {
    expect(directoryLicenseNumbers(['MI', 'OR'], [
      { state: 'MI', license_number: null }, { state: 'OR', license_number: ' ' },
    ])).toEqual([{ state: 'MI', numbers: [] }, { state: 'OR', numbers: [] }]);
  });
});