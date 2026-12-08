import { describe, it, expect } from 'vitest';
import {
  buildSubmissionTimeline,
  buildShiftRecommendationRows,
  isScarceCoverageSlot,
  LONG_SHIFT_BREAK_POLICY,
  PROVIDER_MEETING_BLACKOUT_WINDOW,
  TELEHEALTH_FORECAST_KINDS,
  type ParsedShiftsBlob,
  type SubmissionRow,
  type ShiftRecommendationRow,
} from '@/lib/submissionTimeline';
import { DEFAULT_VALIDATION_CONFIG } from '@/lib/availabilityValidation';

const FIXTURE_TARGET_MONTH = '2026-06-01';

const validRecurring = JSON.stringify([
  { 'Day of Week': 'Monday', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
  { 'Day of Week': 'Wednesday', 'Start Time (ET)': '1:00 PM', 'End Time (ET)': '5:00 PM' },
]);
const validOneOff = JSON.stringify([
  { 'Date': '06-04-2026', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
]);
const inHome = JSON.stringify([
  { 'Date': '06-11-2026', 'Start Time (ET)': '8:00 AM', 'End Time (ET)': '12:00 PM' },
]);

const baseSubmission: SubmissionRow = {
  id: 'sub-1',
  submitted_at: '2026-05-01T00:00:00Z',
  parsed_shifts: {
    recurring_virtual: validRecurring,
    one_off_virtual: validOneOff,
    in_home_clinic: inHome,
    email: 'test.provider@vitable.health',
  } as ParsedShiftsBlob,
};

describe('buildSubmissionTimeline', () => {
  it('produces a deterministic timeline given identical inputs (evaluator/emitter parity)', () => {
    const args = {
      submissions: [baseSubmission],
      identity: { name: 'Test Provider', email: baseSubmission.parsed_shifts!.email },
      targetMonth: FIXTURE_TARGET_MONTH,
    };
    const a = buildSubmissionTimeline(args.submissions, args.identity, args.targetMonth);
    const b = buildSubmissionTimeline(args.submissions, args.identity, args.targetMonth);
    expect(serializeTimeline(a.timeline)).toEqual(serializeTimeline(b.timeline));
    expect(serializeTimeline(a.forecastTimeline)).toEqual(serializeTimeline(b.forecastTimeline));
    expect(a.summary).toEqual(b.summary);
  });

  it('excludes in_home_clinic from forecast hours by default', () => {
    const result = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider' },
      FIXTURE_TARGET_MONTH,
    );
    // Recurring: Mondays in June 2026 (5) × 3h + Wednesdays (4) × 4h = 31h
    // One-off: 3h
    // In-home: 4h
    // Forecast (telehealth) total = 31 + 3 = 34. In-home (4) is excluded.
    expect(result.summary.final_approvable_hours).toBe(34);
    expect(result.summary.total_normalized_timeline_hours).toBe(38);
    const forecastKinds = new Set(result.forecastTimeline.map(s => s.source.kind));
    expect(forecastKinds.has('in_home')).toBe(false);
    const fullKinds = new Set(result.timeline.map(s => s.source.kind));
    expect(fullKinds.has('in_home')).toBe(true);
  });

  it('includes in_home_clinic in forecast hours when explicitly opted in', () => {
    const result = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider' },
      FIXTURE_TARGET_MONTH,
      { forecastKinds: ['recurring', 'one_off', 'in_home'] },
    );
    expect(result.summary.final_approvable_hours).toBe(38);
  });

  it('default forecastKinds is recurring + one_off', () => {
    expect(TELEHEALTH_FORECAST_KINDS.sort()).toEqual(['one_off', 'recurring']);
  });
});

describe('buildShiftRecommendationRows', () => {
  it('schedules therapy shifts only in whole 50-minute appointment blocks', () => {
    const validation = buildSubmissionTimeline(
      [oneOffSubmission('nancy-therapy', '01-01-2027', '3:45 PM', '4:45 PM')],
      { name: 'Nancy Distefano' },
      '2027-01-01',
      { config: { ...DEFAULT_VALIDATION_CONFIG, min_single_shift_hours: 0 } },
    );
    const rows = buildShiftRecommendationRows({
      providerId: 'nancy',
      providerName: 'Nancy Distefano',
      targetMonth: '2027-01-01',
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      unallocatedForecastPublishReason: 'Publish therapy',
      minimumPublishedShiftMinutes: 50,
      declinedHours: 0,
      declineAll: false,
      allocations: [],
      decisionRunId: 'run-nancy-therapy',
    });
    const published = rows.filter(row => row.recommendation === 'publish');
    expect(published).toHaveLength(1);
    expect(published[0].start_min).toBe(15 * 60 + 45);
    expect(published[0].end_min).toBe(16 * 60 + 35);
  });

  it('trims therapy windows to whole 50-minute blocks (40m visit + 10m charting)', () => {
    for (const [end, expected] of [['1:45 PM', 0], ['2:00 PM', 50], ['2:30 PM', 50], ['3:00 PM', 100]] as const) {
      const validation = buildSubmissionTimeline(
        [oneOffSubmission('nancy-' + end, '01-04-2027', '1:00 PM', end)],
        { name: 'Nancy Distefano' },
        '2027-01-01',
        { config: { ...DEFAULT_VALIDATION_CONFIG, min_single_shift_hours: 0 } },
      );
      const rows = buildShiftRecommendationRows({
        providerId: 'nancy', providerName: 'Nancy Distefano', targetMonth: '2027-01-01',
        timeline: validation.timeline, forecastTimeline: validation.forecastTimeline,
        unallocatedForecastPublishReason: 'Publish therapy', minimumPublishedShiftMinutes: 50,
        declinedHours: 0, declineAll: false, allocations: [], decisionRunId: 'run',
      });
      const published = rows.filter(row => row.recommendation === 'publish');
      expect(published.reduce((n, r) => n + r.end_min - r.start_min, 0)).toBe(expected);
    }
  });

  it('produces identical rows when called twice with the same inputs', () => {
    const validation = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider' },
      FIXTURE_TARGET_MONTH,
    );
    const args = {
      providerId: 'p1',
      providerName: 'Test Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 5,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 20 }, { state: 'NJ', hours: 9 }],
      decisionRunId: 'run-1',
    };
    const a = buildShiftRecommendationRows(args);
    const b = buildShiftRecommendationRows(args);
    expect(stripVolatile(a)).toEqual(stripVolatile(b));
  });

  it('in-home slots are always publish, not consumed by cut budget', () => {
    const validation = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider' },
      FIXTURE_TARGET_MONTH,
    );
    const rows = buildShiftRecommendationRows({
      providerId: 'p1',
      providerName: 'Test Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      // Decline-all: every forecast slot must be cut, but in-home stays.
      declinedHours: 0,
      declineAll: true,
      allocations: [],
      decisionRunId: 'run-1',
    });
    const inHomeRows = rows.filter(r => r.shift_type === 'in_home_clinic');
    const cutInHome = inHomeRows.filter(r => r.recommendation === 'cut');
    expect(inHomeRows.length).toBeGreaterThan(0);
    expect(cutInHome).toHaveLength(0);
    expect(inHomeRows.every(r => r.recommendation === 'publish')).toBe(true);
    // All telehealth slots should be cut on declineAll
    const teleRows = rows.filter(r => r.shift_type !== 'in_home_clinic');
    expect(teleRows.every(r => r.recommendation === 'cut')).toBe(true);
  });

  it('cut budget walks forecast slots latest-first', () => {
    const validation = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider' },
      FIXTURE_TARGET_MONTH,
    );
    // Forecast total = 34h; decline 8h → ~2 forecast slots cut, latest first.
    const rows = buildShiftRecommendationRows({
      providerId: 'p1',
      providerName: 'Test Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 8,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 26 }],
      decisionRunId: 'run-1',
    });
    const teleCut = rows.filter(r => r.shift_type !== 'in_home_clinic' && r.recommendation === 'cut');
    expect(teleCut.length).toBeGreaterThan(0);
    const cutHoursSum = teleCut.reduce((s, r) => s + r.hours, 0);
    expect(cutHoursSum).toBeGreaterThanOrEqual(8);
  });

  it('splits a forecast block when only part of the block should be cut', () => {
    const submission = oneOffSubmission('sub-split-cut', '06-04-2026', '9:00 AM', '5:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Split Cut Provider' },
      FIXTURE_TARGET_MONTH,
    );

    const rows = buildShiftRecommendationRows({
      providerId: 'p-split-cut',
      providerName: 'Split Cut Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 3,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 5 }],
      decisionRunId: 'run-split-cut',
    });

    expect(rows).toEqual([
      expect.objectContaining({
        start_min: 9 * 60,
        end_min: 14 * 60,
        hours: 5,
        recommendation: 'publish',
        assigned_state: 'PA',
      }),
      expect.objectContaining({
        start_min: 14 * 60,
        end_min: 17 * 60,
        hours: 3,
        recommendation: 'cut',
        assigned_state: null,
      }),
    ]);
    expect(rows[1].recommendation_reason).toContain('Trimmed as oversupply');
  });

  it('keeps a published operational shift whole even when state allocations are fragmented', () => {
    const submission = oneOffSubmission('sub-split-state', '06-04-2026', '9:00 AM', '5:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Split State Provider' },
      FIXTURE_TARGET_MONTH,
    );

    const rows = buildShiftRecommendationRows({
      providerId: 'p-split-state',
      providerName: 'Split State Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 0,
      declineAll: false,
      allocations: [
        { state: 'PA', hours: 2 },
        { state: 'NJ', hours: 6 },
      ],
      decisionRunId: 'run-split-state',
    });

    expect(rows).toEqual([
      expect.objectContaining({
        start_min: 9 * 60,
        end_min: 17 * 60,
        hours: 8,
        recommendation: 'publish',
        assigned_state: 'NJ',
      }),
    ]);
    expect(rows[0].recommendation_reason).toContain('state allocation is planning math only');
    expect(rows[0].start_min % 30).toBe(0);
    expect(rows[0].end_min % 30).toBe(0);
  });

  it('rounds partial cut boundaries to 30-minute operational blocks', () => {
    const submission = oneOffSubmission('sub-fractional-cut', '06-04-2026', '9:00 AM', '7:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Fractional Cut Provider' },
      FIXTURE_TARGET_MONTH,
    );

    const rows = buildShiftRecommendationRows({
      providerId: 'p-fractional-cut',
      providerName: 'Fractional Cut Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 6.2,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 3.8 }],
      decisionRunId: 'run-fractional-cut',
    });

    expect(rows).toEqual([
      expect.objectContaining({
        start_min: 9 * 60,
        end_min: 13 * 60,
        hours: 4,
        recommendation: 'publish',
      }),
      expect.objectContaining({
        start_min: 13 * 60,
        end_min: 19 * 60,
        hours: 6,
        recommendation: 'cut',
      }),
    ]);
    expect(rows.every(row => row.start_min % 30 === 0 && row.end_min % 30 === 0)).toBe(true);
  });

  it('snaps published rows inward to 30-minute operational boundaries', () => {
    const submission = oneOffSubmission('sub-snap-publish', '06-04-2026', '4:10 PM', '7:20 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Snap Publish Provider' },
      FIXTURE_TARGET_MONTH,
    );

    const rows = buildShiftRecommendationRows({
      providerId: 'p-snap-publish',
      providerName: 'Snap Publish Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 0,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 3 }],
      decisionRunId: 'run-snap-publish',
    });

    expect(rows).toEqual([
      expect.objectContaining({
        start_min: 16 * 60 + 30,
        end_min: 19 * 60,
        hours: 2.5,
        recommendation: 'publish',
      }),
    ]);
  });

  it('protects scarce coverage windows from monthly oversupply cuts', () => {
    const scarceSubmission: SubmissionRow = {
      id: 'sub-scarce',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        one_off_virtual: JSON.stringify([
          { 'Date': '06-01-2026', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
          { 'Date': '06-28-2026', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
        ]),
      } as ParsedShiftsBlob,
    };
    const validation = buildSubmissionTimeline(
      [scarceSubmission],
      { name: 'Scarce Provider' },
      FIXTURE_TARGET_MONTH,
    );
    const protectedForecastTimeline = validation.forecastTimeline.filter(isScarceCoverageSlot);
    expect(protectedForecastTimeline.map(s => s.date)).toEqual(['2026-06-28']);

    const rows = buildShiftRecommendationRows({
      providerId: 'p1',
      providerName: 'Scarce Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      protectedForecastTimeline,
      declinedHours: 3,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 3 }],
      decisionRunId: 'run-1',
    });

    const monday = rows.find(r => r.shift_date === '2026-06-01');
    const sunday = rows.find(r => r.shift_date === '2026-06-28');
    expect(monday?.recommendation).toBe('cut');
    expect(sunday?.recommendation).toBe('publish');
    expect(sunday?.recommendation_reason).toContain('scarce coverage window');
  });

  it('emits policy cut rows for MH shifts shorter than 2.5 hours', () => {
    const submission: SubmissionRow = {
      id: 'sub-mh',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        one_off_virtual: JSON.stringify([
          { 'Date': '06-04-2026', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '11:00 AM' },
          { 'Date': '06-05-2026', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '11:30 AM' },
        ]),
      } as ParsedShiftsBlob,
    };
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'MH Coach' },
      FIXTURE_TARGET_MONTH,
      { config: { ...DEFAULT_VALIDATION_CONFIG, min_single_shift_hours: 2.5 } },
    );
    const rows = buildShiftRecommendationRows({
      providerId: 'mh-1',
      providerName: 'MH Coach',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      policyCutTimeline: validation.forecastPolicyCutTimeline,
      policyCutReason: 'Cut — mental health shifts must be at least 2.5h',
      unallocatedForecastPublishReason: 'Publish (mental health schedule)',
      declinedHours: 0,
      declineAll: false,
      allocations: [],
      decisionRunId: 'run-mh',
    });

    const cutRows = rows.filter(r => r.recommendation === 'cut');
    const publishRows = rows.filter(r => r.recommendation === 'publish');
    expect(cutRows).toHaveLength(1);
    expect(cutRows[0].shift_date).toBe('2026-06-04');
    expect(cutRows[0].recommendation_reason).toContain('2.5h');
    expect(publishRows).toHaveLength(1);
    expect(publishRows[0].recommendation_reason).toContain('mental health schedule');
  });
});

describe('scheduling-layer break and blackout rules', () => {
  it('turns a 9 AM-9 PM shift into 11 schedulable hours with a mandatory 1-hour break', () => {
    const submission = oneOffSubmission('sub-long', '06-23-2026', '9:00 AM', '9:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Brittney Afram' },
      FIXTURE_TARGET_MONTH,
    );

    expect(validation.summary.final_approvable_hours).toBe(11);
    expect(validation.summary.hours_removed_for_long_shift_breaks).toBe(1);
    expect(validation.schedulingAdjustments.longShiftBreaks).toHaveLength(1);
    expect(validation.schedulingAdjustments.longShiftBreaks[0]).toMatchObject({
      policy: LONG_SHIFT_BREAK_POLICY,
      originalShiftHours: 12,
      scheduledHoursAfterBreak: 11,
      startMin: 14 * 60 + 30,
      endMin: 15 * 60 + 30,
    });
    expect(serializeTimeline(validation.timeline)).toEqual([
      { date: '2026-06-23', startMin: 540, endMin: 870, kind: 'one_off', submissionId: 'sub-long' },
      { date: '2026-06-23', startMin: 930, endMin: 1260, kind: 'one_off', submissionId: 'sub-long' },
    ]);

    const rows = buildShiftRecommendationRows({
      providerId: 'p-long',
      providerName: 'Brittney Afram',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 0,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 11 }],
      decisionRunId: 'run-long',
    });
    expect(rows).toHaveLength(2);
    expect(rows.every(row => row.recommendation === 'publish')).toBe(true);
    expect(rows.every(row => row.hours < 12)).toBe(true);
    expect(rows[0].recommendation_reason).toContain('Mandatory 1-hour break applied (14:30-15:30 ET)');
  });

  it('removes the June 24 provider meeting hour from overlapping availability', () => {
    const submission = oneOffSubmission('sub-meeting', '06-24-2026', '9:00 AM', '5:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Meeting Provider' },
      FIXTURE_TARGET_MONTH,
    );

    expect(validation.summary.final_approvable_hours).toBe(7);
    expect(validation.summary.hours_removed_for_provider_meeting_blackouts).toBe(1);
    expect(validation.schedulingAdjustments.providerMeetingBlackouts).toHaveLength(1);
    expect(validation.schedulingAdjustments.providerMeetingBlackouts[0]).toMatchObject({
      blackoutWindow: PROVIDER_MEETING_BLACKOUT_WINDOW,
      startMin: 720,
      endMin: 780,
      hoursRemoved: 1,
    });
    expect(serializeTimeline(validation.timeline)).toEqual([
      { date: '2026-06-24', startMin: 540, endMin: 720, kind: 'one_off', submissionId: 'sub-meeting' },
      { date: '2026-06-24', startMin: 780, endMin: 1020, kind: 'one_off', submissionId: 'sub-meeting' },
    ]);
  });

  it('handles a 12-hour shift on the provider meeting date without emitting continuous 12-hour work', () => {
    const submission = oneOffSubmission('sub-both', '06-24-2026', '9:00 AM', '9:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'Brittney Afram' },
      FIXTURE_TARGET_MONTH,
    );

    expect(validation.summary.final_approvable_hours).toBe(11);
    expect(validation.summary.hours_removed_for_provider_meeting_blackouts).toBe(1);
    expect(validation.schedulingAdjustments.providerMeetingBlackouts).toHaveLength(1);
    expect(validation.schedulingAdjustments.longShiftBreaks).toHaveLength(0);
    expect(validation.timeline.every(slot => (slot.endMin - slot.startMin) / 60 < 12)).toBe(true);
    expect(serializeTimeline(validation.timeline)).toEqual([
      { date: '2026-06-24', startMin: 540, endMin: 720, kind: 'one_off', submissionId: 'sub-both' },
      { date: '2026-06-24', startMin: 780, endMin: 1260, kind: 'one_off', submissionId: 'sub-both' },
    ]);

    const rows = buildShiftRecommendationRows({
      providerId: 'p-brittany',
      providerName: 'Brittney Afram',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 0,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 11 }],
      decisionRunId: 'run-both',
    });
    expect(rows.every(row => row.recommendation === 'publish')).toBe(true);
    expect(rows.every(row => row.hours < 12)).toBe(true);
    expect(rows[0].recommendation_reason).toContain('Provider meeting blackout removed 12:00-13:00 ET');
  });

  it('does not emit a continuous 12-hour publishable shift', () => {
    const submission = oneOffSubmission('sub-no-12h-row', '06-23-2026', '9:00 AM', '9:00 PM');
    const validation = buildSubmissionTimeline(
      [submission],
      { name: 'No Continuous Shift Provider' },
      FIXTURE_TARGET_MONTH,
    );
    const rows = buildShiftRecommendationRows({
      providerId: 'p-no-12h-row',
      providerName: 'No Continuous Shift Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation.timeline,
      forecastTimeline: validation.forecastTimeline,
      declinedHours: 0,
      declineAll: false,
      allocations: [{ state: 'PA', hours: 11 }],
      decisionRunId: 'run-no-12h-row',
    });

    expect(rows).not.toContainEqual(expect.objectContaining({
      recommendation: 'publish',
      start_min: 540,
      end_min: 1260,
    }));
    expect(rows.filter(row => row.recommendation === 'publish').every(row => row.hours < 12)).toBe(true);
  });
});

describe('Evaluator/emitter parity (full pipeline)', () => {
  it('two passes (one simulating evaluator, one simulating emitter) produce the same shift_recommendation rows', () => {
    // First call: "evaluator" — runs validation, decides accepted/declined.
    const validation1 = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider', email: baseSubmission.parsed_shifts!.email },
      FIXTURE_TARGET_MONTH,
    );
    const decisionRunId = 'run-evaluator';
    const declined = 4;
    const allocations = [{ state: 'PA', hours: validation1.summary.final_approvable_hours - declined }];
    const evaluatorRows = buildShiftRecommendationRows({
      providerId: 'p1',
      providerName: 'Test Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation1.timeline,
      forecastTimeline: validation1.forecastTimeline,
      declinedHours: declined,
      declineAll: false,
      allocations,
      decisionRunId,
    });

    // Second call: "emitter" — re-runs the same pipeline against the same
    // submissions and the same decision_notes-derived allocations.
    const validation2 = buildSubmissionTimeline(
      [baseSubmission],
      { name: 'Test Provider', email: baseSubmission.parsed_shifts!.email },
      FIXTURE_TARGET_MONTH,
    );
    const emitterRows = buildShiftRecommendationRows({
      providerId: 'p1',
      providerName: 'Test Provider',
      targetMonth: FIXTURE_TARGET_MONTH,
      timeline: validation2.timeline,
      forecastTimeline: validation2.forecastTimeline,
      declinedHours: declined,
      declineAll: false,
      allocations,
      decisionRunId,
    });

    expect(stripVolatile(evaluatorRows)).toEqual(stripVolatile(emitterRows));
  });

  it('parity holds even when raw input contains an AM/PM error that gets corrected', () => {
    const submission: SubmissionRow = {
      id: 'sub-cassondra',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Friday', 'Start Time (ET)': '4:00 AM', 'End Time (ET)': '9:00 PM' },
        ]),
      } as ParsedShiftsBlob,
    };
    const ident = { name: 'Cassondra Hawkins' };
    const a = buildSubmissionTimeline([submission], ident, FIXTURE_TARGET_MONTH);
    const b = buildSubmissionTimeline([submission], ident, FIXTURE_TARGET_MONTH);
    expect(serializeTimeline(a.timeline)).toEqual(serializeTimeline(b.timeline));
    // After correction (4 PM–9 PM, 5h × 4 Fridays in June 2026) = 20h
    expect(a.summary.final_approvable_hours).toBe(20);
  });
});

describe('unavailable_dates filtering', () => {
  it('removes recurring slots that fall on a Start Date / End Date entry (single day)', () => {
    // Akosua's case: recurring Mon 9-12, off on 6/1 (a Monday).
    const submission: SubmissionRow = {
      id: 'sub-akosua-1',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Monday', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
        ]),
        unavailable_dates: JSON.stringify([
          { 'Start Date': '06-01-2026', 'End Date': '06-01-2026' },
        ]),
      } as ParsedShiftsBlob,
    };
    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Akosua' },
      FIXTURE_TARGET_MONTH,
    );
    const dates = result.timeline.map(s => s.date);
    expect(dates).not.toContain('2026-06-01');
    // Other Mondays in June 2026: 6/8, 6/15, 6/22, 6/29 → 4 remaining.
    expect(dates.filter(d => /^2026-06-\d{2}$/.test(d))).toHaveLength(4);
  });

  it('expands a Start Date → End Date range into all inclusive days', () => {
    // Off 6/6 through 6/8 (Sat–Mon); recurring Mon 9-12 should drop 6/8.
    const submission: SubmissionRow = {
      id: 'sub-akosua-2',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Monday', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
        ]),
        unavailable_dates: JSON.stringify([
          { 'Start Date': '06-06-2026', 'End Date': '06-08-2026' },
        ]),
      } as ParsedShiftsBlob,
    };
    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Akosua' },
      FIXTURE_TARGET_MONTH,
    );
    const dates = result.timeline.map(s => s.date);
    expect(dates).not.toContain('2026-06-08');
    // 5 Mondays in June 2026, minus 6/8 = 4.
    expect(dates).toHaveLength(4);
  });

  it("filters Akosua's full off-shift list against her recurring Mon 9-12", () => {
    const submission: SubmissionRow = {
      id: 'sub-akosua-full',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Monday', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
        ]),
        unavailable_dates: JSON.stringify([
          { 'Start Date': '06-01-2026', 'End Date': '06-01-2026' },
          { 'Start Date': '06-03-2026', 'End Date': '06-03-2026' },
          { 'Start Date': '06-06-2026', 'End Date': '06-08-2026' },
          { 'Start Date': '06-12-2026', 'End Date': '06-14-2026' },
          { 'Start Date': '06-16-2026', 'End Date': '06-16-2026' },
          { 'Start Date': '06-18-2026', 'End Date': '06-18-2026' },
          { 'Start Date': '06-20-2026', 'End Date': '06-20-2026' },
          { 'Start Date': '06-23-2026', 'End Date': '06-23-2026' },
          { 'Start Date': '06-26-2026', 'End Date': '06-27-2026' },
          { 'Start Date': '06-29-2026', 'End Date': '06-29-2026' },
        ]),
      } as ParsedShiftsBlob,
    };
    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Akosua' },
      FIXTURE_TARGET_MONTH,
    );
    // June 2026 Mondays: 1, 8, 15, 22, 29.
    // Off list covers: 1 (single), 8 (range 6-8), 29 (single). 15 and 22 remain.
    const dates = result.timeline.map(s => s.date).sort();
    expect(dates).toEqual(['2026-06-15', '2026-06-22']);
  });

  it('legacy { Date } entries still work as a fallback', () => {
    const submission: SubmissionRow = {
      id: 'sub-legacy',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Monday', 'Start Time (ET)': '9:00 AM', 'End Time (ET)': '12:00 PM' },
        ]),
        unavailable_dates: JSON.stringify([
          { 'Date': '06-01-2026' },
        ]),
      } as ParsedShiftsBlob,
    };
    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Akosua' },
      FIXTURE_TARGET_MONTH,
    );
    expect(result.timeline.map(s => s.date)).not.toContain('2026-06-01');
  });

  it('keeps Abiah Grant July Wednesdays when the confirmed comment contradicts a broad unavailable range', () => {
    const submission: SubmissionRow = {
      id: 'sub-abiah-july',
      submitted_at: '2026-06-01T21:01:26Z',
      parsed_shifts: {
        email: 'abiah.grant@vitablehealth.com',
        comments: 'I am available every Wednesday, 11 am - 4 pm ET for the month of July. Thank you',
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Wednesday', 'Start Time (ET)': '11:00 AM', 'End Time (ET)': '04:00 PM' },
        ]),
        unavailable_dates: JSON.stringify([
          { 'Start Date': '07-01-2026', 'End Date': '07-29-2026' },
        ]),
      } as ParsedShiftsBlob,
    };

    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Abiah Grant', email: 'abiah.grant@vitablehealth.com' },
      '2026-07-01',
    );

    expect(result.summary.final_approvable_hours).toBe(25);
    expect(result.summary.hours_removed_for_unavailability).toBe(0);
    expect(result.timeline.map(s => s.date).sort()).toEqual([
      '2026-07-01',
      '2026-07-08',
      '2026-07-15',
      '2026-07-22',
      '2026-07-29',
    ]);
    expect(result.unavailableDateOverrides).toEqual([
      expect.objectContaining({
        startDate: '2026-07-01',
        endDate: '2026-07-29',
      }),
    ]);
  });
});

describe('needs_review scenarios (no auto-decision)', () => {
  it('a submission with an 8 AM–11:59 PM recurring entry without an override is flagged needs_review', () => {
    const submission: SubmissionRow = {
      id: 'sub-x',
      submitted_at: '2026-05-01T00:00:00Z',
      parsed_shifts: {
        recurring_virtual: JSON.stringify([
          { 'Day of Week': 'Monday', 'Start Time (ET)': '8:00 AM', 'End Time (ET)': '11:59 PM' },
        ]),
      } as ParsedShiftsBlob,
    };
    const result = buildSubmissionTimeline(
      [submission],
      { name: 'Unknown Provider' },
      FIXTURE_TARGET_MONTH,
    );
    expect(result.summary.intervals_needing_review).toBeGreaterThan(0);
    // Hours flagged for review do NOT count toward forecast.
    expect(result.summary.final_approvable_hours).toBe(0);
  });
});

function oneOffSubmission(
  id: string,
  date: string,
  start: string,
  end: string,
): SubmissionRow {
  return {
    id,
    submitted_at: '2026-05-01T00:00:00Z',
    parsed_shifts: {
      one_off_virtual: JSON.stringify([
        { Date: date, 'Start Time (ET)': start, 'End Time (ET)': end },
      ]),
    } as ParsedShiftsBlob,
  };
}

function serializeTimeline(slots: { date: string; startMin: number; endMin: number; source: { kind: string; submissionId?: string } }[]) {
  return slots
    .map(s => ({
      date: s.date,
      startMin: s.startMin,
      endMin: s.endMin,
      kind: s.source.kind,
      submissionId: s.source.submissionId,
    }))
    .sort((a, b) =>
      a.date.localeCompare(b.date) ||
      a.startMin - b.startMin ||
      a.endMin - b.endMin,
    );
}

function stripVolatile(rows: ShiftRecommendationRow[]): Omit<ShiftRecommendationRow, 'decision_run_id'>[] {
  return rows
    .map(({ decision_run_id: _drop, ...rest }) => rest)
    .sort((a, b) =>
      a.shift_date.localeCompare(b.shift_date) ||
      a.start_min - b.start_min ||
      a.end_min - b.end_min,
    );
}

describe('week-balanced oversupply trim', () => {
  it('spreads cuts across weeks instead of emptying the end of the month', () => {
    // Mon–Fri 2h shifts for 4 weeks of Nov 2026 (40h); cut 16h.
    const dates: string[] = [];
    for (const wk of [2, 9, 16, 23]) for (let d = 0; d < 5; d++) dates.push(`2026-11-${String(wk + d).padStart(2, '0')}`);
    const slots = dates.map(date => ({ date, startMin: 540, endMin: 660, source: {} as never }));
    const rows = buildShiftRecommendationRows({
      providerId: 'p', providerName: 'P', targetMonth: '2026-11-01',
      timeline: slots, forecastTimeline: slots,
      declinedHours: 16, declineAll: false,
      allocations: [{ state: 'GA', hours: 24 }], decisionRunId: 'r',
    });
    const keptByWeek = [2, 9, 16, 23].map(start =>
      rows.filter(r => r.recommendation === 'publish' && +r.shift_date.slice(8) >= start && +r.shift_date.slice(8) < start + 7)
        .reduce((s, r) => s + r.hours, 0));
    expect(keptByWeek).toEqual([6, 6, 6, 6]);
  });
});
