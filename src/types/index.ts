export interface NavItem {
  label: string;
  href: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface PrivacyPromise {
  title: string;
  description: string;
}

export type LetterStatus =
  | "invalid"
  | "not_found"
  | "waiting"
  | "ready"
  | "opened"
  | "expired"
  | "error";

export type MilestoneId =
  | "M0"
  | "M1"
  | "M2"
  | "M3"
  | "M4"
  | "M5"
  | "M6"
  | "M7"
  | "M8";
