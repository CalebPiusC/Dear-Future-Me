"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Lock,
  Trash2,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DatePicker, formatReadableDate } from "@/components/ui/DatePicker";
import { GroupedRow, GroupedSection } from "@/components/ui/GroupedList";
import { Field, TextArea } from "@/components/ui/Input";
import { Sheet } from "@/components/ui/Sheet";
import { SITE_CONFIG } from "@/lib/site";

function buildPresets() {
  const now = new Date();
  const sixMonths = new Date(now.getFullYear(), now.getMonth() + 6, now.getDate());
  const oneYear = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  return [
    { label: `Jan 1, ${newYear.getFullYear()}`, date: newYear },
    { label: "6 months", date: sixMonths },
    { label: "1 year", date: oneYear },
  ];
}

export function NewLetterPreview() {
  const presets = useMemo(() => buildPresets(), []);
  const [letterText, setLetterText] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(presets[1].date);
  const [draftDate, setDraftDate] = useState<Date | null>(presets[1].date);
  const [dateSheetOpen, setDateSheetOpen] = useState(false);
  const [sealSheetOpen, setSealSheetOpen] = useState(false);
  const [discardSheetOpen, setDiscardSheetOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wordCount = useMemo(() => {
    const trimmed = letterText.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [letterText]);

  const charCount = letterText.length;

  const openDateSheet = () => {
    setDraftDate(selectedDate ?? presets[1].date);
    setDateSheetOpen(true);
  };

  const handlePreviewSeal = () => {
    if (!letterText.trim()) {
      setError("Write a short note first to preview the sealing sheet.");
      return;
    }
    setError(null);
    setSealSheetOpen(true);
  };

  return (
    <section className="safe-px mx-auto w-full max-w-2xl py-8 sm:px-8 sm:py-12">
      <div className="space-y-6">
        {/* Honest M1 notice */}
        <GroupedSection>
          <GroupedRow
            tone="accent"
            icon={<AlertCircle className="h-4.5 w-4.5" strokeWidth={1.9} />}
            title="Interface preview — not yet saving or encrypting"
            description="Browser-side AES-256-GCM encryption and sealing are planned for M2–M4. Nothing you type here is saved, stored, or sent anywhere."
          />
        </GroupedSection>

        {/* Refined Apple-inspired writing surface */}
        <div className="space-y-2.5">
          <Field
            id="letter-preview-editor"
            label="Your letter (local preview only)"
            error={error ?? undefined}
            hint={`${wordCount} ${wordCount === 1 ? "word" : "words"} · ${charCount} / 8,000 characters`}
          >
            <TextArea
              id="letter-preview-editor"
              editorial
              maxLength={8000}
              hasError={Boolean(error)}
              value={letterText}
              onChange={(event) => {
                setLetterText(event.target.value);
                if (error && event.target.value.trim()) setError(null);
              }}
              placeholder="Dear future me,&#10;&#10;Take a quiet moment to write something worth remembering…"
            />
          </Field>
        </div>

        {/* Grouped controls */}
        <GroupedSection
          title="Opening details"
          footer="In M2–M4, date validation and timezone rules will be enforced on the server before sealing."
        >
          <GroupedRow
            icon={<Calendar className="h-4 w-4" strokeWidth={1.8} />}
            title="Opening date"
            description={
              selectedDate ? formatReadableDate(selectedDate) : "Choose a future date"
            }
            trailing="Change"
            showChevron
            onClick={openDateSheet}
          />
          <GroupedRow
            icon={<Lock className="h-4 w-4" strokeWidth={1.8} />}
            title="Encryption"
            description="AES-256-GCM in browser (arrives in M2)"
          />
        </GroupedSection>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Button variant="primary" size="lg" onClick={handlePreviewSeal}>
              <Lock className="h-4 w-4" strokeWidth={1.9} />
              Preview sealing sheet
            </Button>
            <ButtonLink href={SITE_CONFIG.routes.privacy} variant="tertiary" size="lg">
              Privacy notes
            </ButtonLink>
          </div>

          {letterText.length > 0 ? (
            <Button
              variant="destructive"
              size="md"
              onClick={() => setDiscardSheetOpen(true)}
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.8} />
              Clear draft
            </Button>
          ) : null}
        </div>
      </div>

      {/* Bottom sheet Date Picker */}
      <Sheet
        open={dateSheetOpen}
        onClose={() => setDateSheetOpen(false)}
        title="Choose opening date"
        description="Pick a preset or select a day on the calendar."
      >
        <DatePicker
          value={draftDate}
          onChange={setDraftDate}
          presets={presets}
          confirmLabel="Use this date"
          onConfirm={(date) => {
            setSelectedDate(date);
            setDateSheetOpen(false);
          }}
        />
      </Sheet>

      {/* Sealing confirmation preview sheet */}
      <Sheet
        open={sealSheetOpen}
        onClose={() => setSealSheetOpen(false)}
        title="Sealing preview"
        description="Actual sealing and link generation are not active in M1."
        footer={
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setSealSheetOpen(false)}
            >
              Close preview
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <GroupedSection>
            <GroupedRow
              title="Opening date"
              description={selectedDate ? formatReadableDate(selectedDate) : "Not selected"}
            />
            <GroupedRow
              title="Length"
              description={`${wordCount} ${wordCount === 1 ? "word" : "words"} (${charCount} characters)`}
            />
            <GroupedRow
              tone="accent"
              title="No letter was saved"
              description={SITE_CONFIG.lostLinkWarning}
            />
          </GroupedSection>
        </div>
      </Sheet>

      {/* Destructive confirmation sheet */}
      <Sheet
        open={discardSheetOpen}
        onClose={() => setDiscardSheetOpen(false)}
        title="Clear preview text?"
        description="This removes what you typed in the local UI preview."
        footer={
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setDiscardSheetOpen(false)}
            >
              Keep editing
            </Button>
            <Button
              variant="destructive"
              size="md"
              onClick={() => {
                setLetterText("");
                setDiscardSheetOpen(false);
              }}
            >
              Clear text
            </Button>
          </div>
        }
      >
        <p className="text-[14.5px] leading-relaxed text-ink-muted">
          Because this is an M1 interface preview, no drafts are stored on disk or
          sent to a server.
        </p>
      </Sheet>
    </section>
  );
}
