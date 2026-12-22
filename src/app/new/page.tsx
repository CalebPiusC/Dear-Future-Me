import type { Metadata } from "next";
import { MilestoneNotice } from "@/components/shared/MilestoneNotice";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Write a letter",
  description:
    "The Dear Future Me letter-writing and sealing experience is currently in development.",
};

export default function NewLetterPage() {
  return (
    <MilestoneNotice
      eyebrow="In development"
      title="The writing room is on its way."
      summary="Soon, you will be able to write a letter to your future self here, pick an opening date, and seal it into a private link."
      milestoneNote="Letter creation, local drafts, and browser-side encryption are not implemented yet. Nothing you visit here is saved or sent to any server."
      upcomingItems={[
        "A calm, distraction-free letter editor with optional prompts and a word counter.",
        "Local draft saving on your device with automatic 30-day expiry.",
        "Preset and custom opening dates with timezone selection.",
        "Browser-side AES-256-GCM encryption and sealing before anything leaves your device (planned for M2–M4).",
      ]}
      secondaryAction={{
        label: "Read privacy notes",
        href: SITE_CONFIG.routes.privacy,
      }}
    />
  );
}
