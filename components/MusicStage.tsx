"use client";
import { useState } from "react";
export default function MusicStage({ active, band, sparks }: { active: number | null; band: boolean; sparks: number }) {
  const [motion, setMotion] = useState(true);
  const dancing = motion && (active !== null || band);
  return <section aria-label="Sade’s musical stage" className="relative my-6 overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-b from-violet-100 via-pink-50 to-amber-50 p-5 sm:p-7">
    <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-800">Your very own concert</p><h2 className="mt-1 text-2xl font-semibold">Sade’s little stage</h2><p className="mt-2 max-w-sm text-sm text-muted">Play a sound and watch Sade dance. Every new idea belongs on this stage!</p></div><button onClick={() => setMotion(v => !v)} aria-pressed={motion} className="min-h-11 shrink-0 rounded-full border border-violet-200 bg-white px-3 text-xs font-semibold">{motion ? "Pause dancing" : "Let’s dance"}</button></div>
    <div className="relative mx-auto mt-3 flex max-w-lg items-end justify-center gap-5 pb-6">
      <span aria-hidden="true" className={`stage-instrument mb-5 rounded-full bg-rose-200 p-4 text-4xl ${dancing && active !== null && active >= 8 ? "stage-bop" : ""}`}>🥁</span>
      <div className={`relative z-10 rounded-[3rem] bg-white px-4 pt-3 shadow-soft ${dancing ? "stage-dance" : ""}`}><img src="/music/sade-stage.png" alt="Sade smiling on her musical stage" width="140" height="182" className="h-44 w-32 object-contain sm:h-52 sm:w-40" /></div>
      <span aria-hidden="true" className={`stage-instrument mb-5 rounded-full bg-sky-200 p-4 text-4xl ${dancing && active !== null && active < 8 ? "stage-bop" : ""}`}>🎹</span>
      <span aria-hidden="true" className={`absolute right-12 top-1 text-4xl text-violet-600 ${dancing ? "stage-bop" : ""}`}>♪</span><span aria-hidden="true" className="absolute left-16 top-5 text-2xl text-rose-500">✦</span>
      <div aria-hidden="true" className="absolute inset-x-1 bottom-1 h-10 rounded-[50%] bg-violet-300/60" />
    </div>
    <p className="text-center font-display text-base font-medium text-violet-900">{band ? "The band is playing—your turn to shine!" : sparks ? "Look at all the music you’re making!" : "I can try. I can create. I can make music!"}</p>
  </section>;
}
