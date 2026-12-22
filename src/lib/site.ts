import type { NavItem, PrivacyPromise, StepItem } from "@/types";

export const SITE_CONFIG = {
  name: "Dear Future Me",
  tagline: "A private digital time capsule.",
  description:
    "Write a letter to your future self. Seal it away. Open it when the time is right.",
  headline:
    "One day, you'll hear from someone who knows exactly who you used to be.",
  supportingCopy:
    "Write a letter to your future self. Seal it away. Open it when the time is right.",
  primaryCta: "Write a letter",
  lostLinkWarning:
    "If you lose your private link, your letter can never be opened — not by you and not by us.",
  routes: {
    home: "/",
    newLetter: "/new",
    privateLetter: "/l",
    privacy: "/privacy",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Privacy", href: SITE_CONFIG.routes.privacy },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Write",
    description: "Tell your future self something worth remembering.",
    detail:
      "Take a quiet moment. Put down what today feels like — the small hopes, the questions, the ordinary details you don't want to forget.",
  },
  {
    number: "02",
    title: "Seal",
    description: "Choose the day you want to open your letter.",
    detail:
      "Pick a meaningful date in the future. Once sealed, your letter waits quietly until that exact moment arrives.",
  },
  {
    number: "03",
    title: "Return",
    description: "Come back when the time arrives.",
    detail:
      "Keep your private link somewhere safe. When the day comes, open it to read the words your past self left for you.",
  },
];

export const PRIVACY_PROMISES: PrivacyPromise[] = [
  {
    title: "No accounts required.",
    description: "No sign-ups, no passwords to reset, and no profile built around your thoughts.",
  },
  {
    title: "No AI-generated letters.",
    description: "Every word is yours alone. Nothing reads, rewrites, or summarises what you write.",
  },
  {
    title: "No email notifications.",
    description: "We never ask for your email address or send reminders into your inbox.",
  },
  {
    title: "Your private link is your only key.",
    description: "There is no account recovery. Hold onto your link as you would a sealed envelope.",
  },
];
