import { describe, expect, it } from 'vitest';
import { buildServiceLineTargets, reconcileRoundedHours } from '../../supabase/functions/set-monthly-demand-targets/forecastImport';

describe('January 2027 demand forecast import', () => {
  it('keeps rounded state targets reconciled to exactly 2,520 hours', () => {
    const rows = reconcileRoundedHours([
      { state: 'PA', hours: 824.459791 },
      { state: 'TX', hours: 204.8953327 },
      { state: 'NJ', hours: 204.8953327 },
      { state: 'FL', hours: 160.98919 },
      { state: 'DE', hours: 141.4753488 },
      { state: 'OH', hours: 112.2045869 },
      { state: 'VA', hours: 113.8372173 },
      { state: 'OTHER', hours: 757.2432006 },
    ], 2520);
    expect(rows.reduce((sum, row) => sum + row.hours, 0)).toBe(2520);
    expect(rows.find(row => row.state === 'PA')?.hours).toBe(824.45);
  });

  it.each([
    ['telemedicine', 2520, 'Telemedicine'],
    ['therapy', 112, 'Therapy / LPC'],
    ['mh_coaching', 220, 'MH Coaching'],
    ['health_coaching', 32, 'Health Coaching'],
  ])('saves %s at %s January hours', (serviceLine, hours, label) => {
    const [row] = buildServiceLineTargets({
      month: '2027-01-01',
      rows: [{ service_line: serviceLine, monthly_hours_target: hours }],
      methodologyVersion: 'v5-tier-seasonal-bh',
      forecastRunId: 'test-run',
      computedAt: '2026-12-04T00:00:00Z',
    });
    expect(row).toMatchObject({ service_line: serviceLine, monthly_hours_target: hours, label, month: '2027-01-01' });
  });
});
