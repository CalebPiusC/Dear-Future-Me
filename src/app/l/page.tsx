import type { Metadata } from "next";
import { MilestoneNotice } from "@/components/shared/MilestoneNotice";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private letter",
  description:
    "The Dear Future Me private letter countdown and opening experience is currently in development.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function PrivateLetterPage() {
  return (
    <MilestoneNotice
      eyebrow="In development"
      title="Private letters cannot be opened yet."
      summary="This page will hold your countdown and, when the opening date arrives, decrypt and display the letter your past self sealed for you."
      milestoneNote="Private-link parsing, server-time countdowns, and browser-side decryption have not been implemented yet. No letter data is read, stored, or returned by this route."
      upcomingItems={[
        {
          title: "Private-link fragment handling",
          description:
            "Secrets stay in the URL fragment so they are never sent to the server.",
        },
        {
          title: "Server-time countdown",
          description:
            "Waits quietly until the exact opening instant using server time.",
        },
        {
          title: "Browser-side decryption & reading view",
          description:
            "Decrypts locally once ready, with a calm editorial reading layout and download option.",
        },
        {
          title: "Independent deletion control",
          description:
            "Lets you remove a live letter using its separate deletion credential (planned for M5).",
        },
      ]}
      secondaryAction={{
        label: "Read privacy notes",
        href: SITE_CONFIG.routes.privacy,
      }}
    />
  );
}
