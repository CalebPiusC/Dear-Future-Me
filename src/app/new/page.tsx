import type { Metadata } from "next";
import { NewLetterPreview } from "@/components/editor/NewLetterPreview";

export const metadata: Metadata = {
  title: "Write a letter",
  description:
    "Preview of the Dear Future Me writing room and date picker interface. Encryption and sealing are planned for M2–M4.",
};

export default function NewLetterPage() {
  return <NewLetterPreview />;
}
