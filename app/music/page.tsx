import type { Metadata } from "next";
import MusicPlayground from "@/components/MusicPlayground";
export const metadata: Metadata = {
  title: "Sade’s Music Playground",
  applicationName: "Sade Music",
  appleWebApp: { capable: true, title: "Sade Music", statusBarStyle: "default" },
  manifest: "/music/manifest.webmanifest",
  description: "Play a rainbow piano, tap the drums and explore three friendly rhythm games with Sade. Free musical play for little learners.",
  alternates: { canonical: "/music" },
};
export default function MusicPage() { return <MusicPlayground />; }
