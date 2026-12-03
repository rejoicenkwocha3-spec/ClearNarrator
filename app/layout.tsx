import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "ClearNarrator — Voiceover production platform for teams",
  description: "Enterprise AI voiceover: find a voice, produce, approve and publish studio-quality narration from any tool or AI agent.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
