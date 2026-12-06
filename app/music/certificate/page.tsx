import type { Metadata } from "next";
import MusicCertificate from "@/components/MusicCertificate";
export const metadata: Metadata = {
  title: "Little Musician Certificate",
  description: "Celebrate musical exploring with a personalized, printable certificate from Sade’s Music Playground.",
  alternates: { canonical: "/music/certificate" },
};
export default function CertificatePage() { return <MusicCertificate />; }
