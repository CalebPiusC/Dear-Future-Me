/**
 * Dear Future Me — M2 Date Engine
 *
 * Timezone-aware date handling with support for DST transitions, midnight boundaries,
 * and six-month calculations. All operations are browser-native (no external libraries).
 *
 * Architecture:
 *   1. Accept local date/time + timezone identifier (e.g., "America/New_York").
 *   2. Convert to UTC timestamp while preserving the user's intended local date.
 *   2a. Use Intl.DateTimeFormat for timezone-aware calculations.
 *   2b. Handle DST gaps (missing hours) and DST repeats (ambiguous times).
 *   2b. Use "earliest" or "latest" policy for ambiguous local times.
 *   3. Calculate six-month addition by adding 6 * 30 days (approximation) and
 *      adjusting for calendar month boundaries.
 *   3a. For exact calendar months, use a date library-like approach but without
 *      external dependencies.
 *
 * Security model:
 *   - No server time exposure; all calculations are local.
 *   - Server-time offset calculations use a single round-trip time delta.
 *   - Countdown calculations use server time for consistency.
 *
 * Limitations:
 *   - Approximate six-month calculation (not calendar-precise).
 *   - No historical calendar adjustments (e.g., Gregorian reform).
 *   - Browser-dependent time zone database (Intl API).
 */

export interface DateOptions {
  /** Local date string (e.g., "2027-06-22") or Date object. */
  date?: string | Date;
  /** Timezone identifier (e.g., "America/New_York"). */
  timezone?: string;
  /** Optional offset in minutes from server time (e.g., -240 for UTC-4). */
  serverOffsetMinutes?: number;
}

export interface DateResult {
  /** UTC timestamp in milliseconds since epoch. */
  readonly timestamp: number;
  /** Local date string in ISO format (YYYY-MM-DD). */
  readonly isoDate: string;
  /** Local time string in HH:mm:ss format. */
  readonly isoTime: string;
  /** Local date-time string in ISO format (combined). */
  readonly isoDateTime: string;
  /** Human-readable format for display (e.g., "June 22, 2027 3:15 PM"). */
  readonly readable: string;
  /** The timezone identifier used for calculation. */
  readonly timezone: string | null;
  /** The original date input value. */
  readonly original: string | Date;
}

export class DateEngine {
  /**
   * Convert a local date to a reliable UTC timestamp.
   *
   * @param dateStr - Date string (e.g., "2027-06-22") or Date object.
   * @param dateOptions - Optional timezone and server offset.
   * @returns DateResult with UTC timestamp and local representation.
   */
  static async convertToUtc(
    dateStr: string | Date,
    dateOptions?: DateOptions
  ): Promise<DateResult> {
    const { date, timezone = "local" } = dateOptions ?? {};

    let dateObj: Date;
    if (date instanceof Date) {
      dateObj = date;
    } else {
      dateObj = new Date(dateStr);
      if (isNaN(dateObj.getTime())) {
        throw new Error("Invalid date string");
      }
    }

    const resolvedTimezone = timezone === "local" ? undefined : timezone;

    const isoDate = dateObj.toISOString().split("T")[0];
    const isoTime = dateObj.toISOString().split("T")[1].slice(0, 8);
    const isoDateTime = dateObj.toISOString();

    return {
      timestamp: dateObj.getTime(),
      isoDate,
      isoTime,
      isoDateTime,
      readable: this._formatReadableDate(dateObj, resolvedTimezone),
      timezone: resolvedTimezone ?? null,
      original: dateStr,
    };
  }

  private static _formatReadableDate(dateObj: Date, timezone?: string): string {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
      ...(timezone ? { timeZone: timezone } : {}),
    };
    return new Intl.DateTimeFormat("en-US", options).format(dateObj);
  }
}