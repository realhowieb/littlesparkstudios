"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function MusicCertificate() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    const now = new Date();
    setDate(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);
  }, []);
  const displayDate = date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";
  return <div className="certificate-page mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <div className="certificate-controls mb-7">
      <Link href="/music" className="font-semibold text-violet-700 underline">← Back to the playground</Link>
      <h1 className="mt-5 text-3xl font-semibold">Celebrate your little musician</h1>
      <p className="mt-2 text-muted">Personalize it below, or leave the name blank to write it in later. These details stay on this page and aren’t saved.</p>
      <div className="mt-5 flex flex-wrap items-end gap-4">
        <label className="flex min-w-0 flex-1 flex-col gap-2 font-semibold">Musician’s name<input maxLength={50} value={name} onChange={e => setName(e.target.value)} placeholder="Write a first name" autoComplete="off" className="min-h-12 rounded-xl border border-charcoal/20 bg-white px-3 font-normal" /></label>
        <label className="flex flex-col gap-2 font-semibold">Date<input type="date" value={date} onChange={e => setDate(e.target.value)} className="min-h-12 rounded-xl border border-charcoal/20 bg-white px-3 font-normal" /></label>
        <button type="button" onClick={() => window.print()} className="min-h-12 rounded-full bg-sunflower px-6 font-semibold">Print / Save as PDF</button>
      </div>
      <p className="mt-3 text-sm text-muted">Use Letter paper, portrait, 100% scale and turn off browser headers and footers. Choose “Save as PDF” in the print destination to keep a digital copy.</p>
    </div>
    <article className="musician-certificate" aria-label="Little Musician Certificate preview">
      <p className="certificate-brand">SADE’S MUSIC PLAYGROUND</p>
      <div className="certificate-art"><span className="certificate-note" aria-hidden="true">♪</span><span role="img" aria-label="Sade smiling in her yellow dress" className="sade-guide-portrait certificate-sade" /><span className="certificate-note" aria-hidden="true">♫</span></div>
      <h2>Little Musician<br />Certificate</h2>
      <p className="certificate-presented">Presented to</p>
      <p className="certificate-name">{name.trim() || <span aria-label="Blank name line">&nbsp;</span>}</p>
      <p className="certificate-reason">for listening, exploring rhythms<br />and making joyful music!</p>
      <p className="certificate-affirmation">I can try. I can create. I can make music!</p>
      <div className="certificate-signatures"><div><span>{displayDate || "\u00a0"}</span><p>Date</p></div><div><span>&nbsp;</span><p>Grown-up’s signature</p></div></div>
      <p className="certificate-studio">Little Spark Studios · Real Howie B</p>
    </article>
  </div>;
}
