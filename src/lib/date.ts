export const TARGET_COMPETITION_DATE = '2027-01-11';
export const ACADEMY_TIMEZONE = 'Asia/Jakarta';

/**
 * Returns today's date string (YYYY-MM-DD) in Asia/Jakarta timezone.
 */
export function getJakartaDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: ACADEMY_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(date);
}

/**
 * Parses YYYY-MM-DD as UTC midnight timestamp to compute calendar day differences cleanly.
 */
function parseDateToUtcDay(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / 86_400_000);
}

/**
 * Returns remaining calendar days from `fromDateStr` (default today in Asia/Jakarta)
 * to `targetDateStr` (default 2027-01-11).
 */
export function getDaysUntil(
  targetDateStr: string = TARGET_COMPETITION_DATE,
  fromDateStr: string = getJakartaDateString()
): number {
  return parseDateToUtcDay(targetDateStr) - parseDateToUtcDay(fromDateStr);
}

/**
 * Adds `days` to a YYYY-MM-DD date string.
 */
export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

/**
 * Formats a YYYY-MM-DD string in readable Indonesian format (e.g. "Senin, 28 Des 2026").
 */
export function formatDateID(dateStr: string, includeWeekday = true): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'UTC',
    weekday: includeWeekday ? 'long' : undefined,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function formatDurationMinutes(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)} mnt`;
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return m === 0 ? `${h} jam` : `${h} jam ${m} mnt`;
}

export function formatTimerMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
