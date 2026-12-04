export type DemandHoursRow = { state: string; hours: number };

export type ServiceLineInput = {
  service_line: string;
  monthly_hours_target: number | string;
  label?: string;
  seasonal_multiplier?: number;
};

const LABELS: Record<string, string> = {
  telemedicine: 'Telemedicine',
  therapy: 'Therapy / LPC',
  mh_coaching: 'MH Coaching',
  health_coaching: 'Health Coaching',
};

const round2 = (value: number) => Math.round(value * 100) / 100;

/** Keep rounded state targets reconciled to the workbook's exact monthly total. */
export function reconcileRoundedHours(rows: DemandHoursRow[], expectedTotal?: number): DemandHoursRow[] {
  const rounded = rows.map(row => ({ ...row, hours: round2(row.hours) }));
  if (expectedTotal === undefined || rounded.length === 0) return rounded;
  if (!Number.isFinite(expectedTotal) || expectedTotal < 0) throw new Error('expected_total_hours must be non-negative');
  const difference = round2(expectedTotal - rounded.reduce((sum, row) => sum + row.hours, 0));
  if (Math.abs(difference) > 1) throw new Error('State targets differ from expected_total_hours by more than one hour');
  const largest = rounded.reduce((best, row, index) => row.hours > rounded[best].hours ? index : best, 0);
  rounded[largest].hours = round2(rounded[largest].hours + difference);
  return rounded;
}

export function buildServiceLineTargets(args: {
  month: string;
  rows: ServiceLineInput[];
  methodologyVersion: string;
  forecastRunId: string;
  computedAt: string;
}) {
  const daysInMonth = new Date(Date.UTC(Number(args.month.slice(0, 4)), Number(args.month.slice(5, 7)), 0)).getUTCDate();
  const weeks = daysInMonth / 7;
  return args.rows.map(row => {
    const serviceLine = String(row.service_line ?? '').trim();
    const monthly = Number(row.monthly_hours_target);
    if (!LABELS[serviceLine] || !Number.isFinite(monthly) || monthly < 0) {
      throw new Error(`Invalid service-line target: ${JSON.stringify(row)}`);
    }
    const seasonal = row.seasonal_multiplier ?? 1;
    if (!Number.isFinite(seasonal) || seasonal < 0) throw new Error(`Invalid seasonal multiplier for ${serviceLine}`);
    const monthlyHours = round2(monthly);
    const weeklyHours = round2(monthlyHours / weeks);
    return {
      service_line: serviceLine,
      label: row.label?.trim() || LABELS[serviceLine],
      month: args.month,
      scope: 'national',
      source_card_id: null,
      raw_weekly_hours: weeklyHours,
      adjusted_weekly_hours: weeklyHours,
      monthly_hours_target: monthlyHours,
      daily_target_hours: round2(weeklyHours / 6),
      seasonal_multiplier: seasonal,
      methodology_version: args.methodologyVersion,
      forecast_run_id: args.forecastRunId,
      computed_at: args.computedAt,
    };
  });
}
