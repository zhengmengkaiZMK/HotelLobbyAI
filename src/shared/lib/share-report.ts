const dayMs = 24 * 60 * 60 * 1000;
const shanghaiOffset = 8 * 60 * 60 * 1000;
const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);

function reportDay(value?: string) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const time = Date.parse(value);
  return Number.isFinite(time) && isoDay(time) === value ? time : undefined;
}

export function shareReportRange(start?: string, end?: string, now = Date.now()) {
  const today = Date.parse(isoDay(now + shanghaiOffset));
  const until = reportDay(end) ?? today;
  const from = Math.min(reportDay(start) ?? until - 6 * dayMs, until);
  return {
    start: isoDay(from), end: isoDay(until),
    from: new Date(from - shanghaiOffset), until: new Date(until + dayMs - shanghaiOffset),
  };
}

const metrics = ['clicks', 'views', 'ctas', 'signups', 'generates', 'purchases'] as const;
export const shareStatColumns = ['day', 'channel', ...metrics] as const;
export type ShareStatRow = { day: string; channel: string } & Record<(typeof metrics)[number], number>;
