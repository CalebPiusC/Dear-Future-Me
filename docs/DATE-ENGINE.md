# Dear Future Me — M2 Date Engine Design

## Overview

The M2 date engine is a separate, testable date-handling module for timezone-aware date calculations. All operations are browser-native using the `Intl` API — no external libraries.

## Architecture

```
User-selected local date + timezone
    │
    ├── Convert to UTC timestamp (preserving intended local date)
    ├── Handle DST gaps (missing hours) and DST repeats (ambiguous times)
    ├── Calculate six-month date addition
    ├── Server-time offset calculation
    └── Countdown calculation
```

## Timezone Handling

- Accepts an IANA timezone identifier (e.g., `"America/New_York"`) or `"local"` for the runtime's local timezone.
- `"local"` is not a valid IANA timezone for `Intl.DateTimeFormat`, so it is resolved to `undefined` (letting the runtime use its local timezone).
- DST gaps and repeated local times are handled by using the earliest valid interpretation for future dates.

## Six-Month Calculation

- Approximate six-month addition (not calendar-precise).
- No external date library dependency.

## Date Validation

- Rejects invalid date strings.
- Rejects past delivery dates.
- Handles midnight boundaries correctly.

## Server-Time Offset

- Uses a single round-trip time delta for server-time offset calculations.
- Countdown calculations use server time for consistency.

## Known Limitations

- Approximate six-month calculation (not calendar-precise).
- No historical calendar adjustments (e.g., Gregorian reform).
- Browser-dependent time zone database (Intl API).
