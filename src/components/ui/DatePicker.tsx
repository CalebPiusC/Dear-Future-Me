"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

interface DatePreset {
  label: string;
  date: Date;
}

interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  onConfirm?: (date: Date) => void;
  confirmLabel?: string;
  presets?: DatePreset[];
  minDate?: Date;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date | null, b: Date): boolean {
  if (!a) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatReadableDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/**
 * Reusable iOS-inspired date picker control with preset quick choices,
 * clean month navigation, 44px-friendly touch targets, and explicit confirm.
 */
export function DatePicker({
  value,
  onChange,
  onConfirm,
  confirmLabel = "Confirm date",
  presets,
  minDate,
}: DatePickerProps) {
  const effectiveMin = useMemo(() => startOfDay(minDate ?? new Date()), [minDate]);
  const initialMonth = value ?? effectiveMin;
  const [viewYear, setViewYear] = useState(initialMonth.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialMonth.getMonth());

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric",
      }).format(new Date(viewYear, viewMonth, 1)),
    [viewYear, viewMonth]
  );

  const days = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d += 1) {
      cells.push(new Date(viewYear, viewMonth, d));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDate = (date: Date) => {
    const clean = startOfDay(date);
    onChange(clean);
    setViewYear(clean.getFullYear());
    setViewMonth(clean.getMonth());
  };

  return (
    <div className="space-y-4">
      {presets && presets.length > 0 ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {presets.map((preset) => {
            const active = isSameDay(value, preset.date);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => selectDate(preset.date)}
                className={cn(
                  "pressable cursor-pointer rounded-[12px] border px-3 py-2.5 text-center text-[13.5px] font-medium",
                  active
                    ? "border-sage/50 bg-sage-soft text-sage-deep"
                    : "border-[var(--hairline)] bg-paper text-charcoal hover:bg-[var(--surface-control)]"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grouped-surface rounded-[18px] p-3.5 sm:p-4">
        {/* Month navigation */}
        <div className="mb-3 flex items-center justify-between">
          <p className="pl-1.5 text-[15px] font-semibold tracking-[-0.01em] text-charcoal">
            {monthLabel}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="pressable flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sage hover:bg-sage-soft"
            >
              <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="pressable flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sage hover:bg-sage-soft"
            >
              <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {WEEKDAYS.map((day, idx) => (
            <span
              key={`${day}-${idx}`}
              className="py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-subtle"
            >
              {day}
            </span>
          ))}

          {/* Days grid */}
          {days.map((date, idx) => {
            if (!date) {
              return <span key={`empty-${idx}`} aria-hidden="true" />;
            }
            const disabled = date < effectiveMin;
            const selected = isSameDay(value, date);
            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={disabled}
                onClick={() => selectDate(date)}
                aria-label={formatReadableDate(date)}
                aria-pressed={selected}
                className={cn(
                  "pressable mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[14.5px] font-medium tabular-nums",
                  selected
                    ? "bg-sage text-ivory shadow-[0_2px_8px_-2px_rgba(74,107,84,0.5)]"
                    : disabled
                      ? "cursor-not-allowed text-ink-subtle/40"
                      : "text-charcoal hover:bg-sage-soft/80"
                )}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {value ? (
        <div className="flex items-center justify-between rounded-[12px] bg-sage-soft/60 px-3.5 py-2.5 text-[13.5px]">
          <span className="text-ink-muted">Selected</span>
          <span className="font-medium text-charcoal">
            {formatReadableDate(value)}
          </span>
        </div>
      ) : null}

      {onConfirm ? (
        <Button
          fullWidth
          size="md"
          disabled={!value}
          onClick={() => {
            if (value) onConfirm(value);
          }}
        >
          {confirmLabel}
        </Button>
      ) : null}
    </div>
  );
}
