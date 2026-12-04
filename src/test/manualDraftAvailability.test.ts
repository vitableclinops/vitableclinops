import { describe, expect, it } from 'vitest';
import {
  buildDraftRowsFromManualAvailability,
  totalManualAvailabilityHours,
} from '@/pages/scheduling/SchedulingWorkbenchPage';

describe('manual draft availability corrections', () => {
  it('excludes saved unavailable dates from corrected hours and draft rows', () => {
    const drafts = [{
      id: 'friday-evening',
      kind: 'recurring_virtual' as const,
      dayOfWeek: 'Friday',
      date: '2027-01-01',
      startTime: '18:00',
      endTime: '21:00',
    }];
    const parsedShifts = {
      unavailable_dates: [{ 'Start Date': '01-08-2027', 'End Date': '01-08-2027' }],
    };

    expect(totalManualAvailabilityHours(drafts, '2027-01', parsedShifts)).toBe(12);
    const rows = buildDraftRowsFromManualAvailability({
      drafts,
      month: '2027-01',
      submissionId: 'submission-1',
      providerId: 'provider-1',
      providerName: 'Steve',
      reason: 'ClinOps confirmed Friday evening availability',
      parsedShifts,
    });

    expect(rows.map(row => row.shift_date)).toEqual([
      '2027-01-01',
      '2027-01-15',
      '2027-01-22',
      '2027-01-29',
    ]);
    expect(rows.every(row => row.start_min === 1080 && row.end_min === 1260 && row.hours === 3)).toBe(true);
  });
});
