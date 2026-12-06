"use client";
import { useEffect, useRef, useState } from "react";
export default function MusicStage({ active, beat, band, sparks, onPlay }: {
  active: number | null; beat: number; band: boolean; sparks: number; onPlay: (index: number) => void;
}) {
  const [movement, setMovement] = useState<"auto" | "dance" | "paused">("auto");
  const [responding, setResponding] = useState(false);
  const pianoStep = useRef(0);
  useEffect(() => {
    if (!beat) return;
    setResponding(true);
    const timer = setTimeout(() => setResponding(false), 1400);
    return () => clearTimeout(timer);
  }, [beat]);
  const dancing = movement !== "paused" && (movement === "dance" || responding || band);
  function piano() { const melody = [0, 2, 4, 7]; onPlay(melody[pianoStep.current % melody.length]); pianoStep.current++; }
  return <section aria-label="Sade’s musical stage" className="relative my-6 overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-b from-violet-100 via-pink-50 to-amber-50 p-5 sm:p-7">
    <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-800">Your very own concert</p><h2 className="mt-1 text-2xl font-semibold">Sade’s little stage</h2><p className="mt-2 max-w-sm text-sm text-muted">Tap the drum or piano right here. Sade will dance along!</p></div><button onClick={() => setMovement(dancing ? "paused" : "dance")} aria-pressed={dancing} className="min-h-11 shrink-0 rounded-full border border-violet-200 bg-white px-3 text-xs font-semibold">{dancing ? "Pause dancing" : "Let’s dance"}</button></div>
    <div className="relative mx-auto mt-3 flex max-w-lg items-end justify-center gap-5 pb-6">
      <button type="button" onClick={() => onPlay(8)} aria-label="Play the stage drum" className={`stage-instrument relative z-20 mb-5 flex min-h-20 min-w-20 flex-col items-center rounded-full border-b-4 border-rose-300 bg-rose-200 p-4 shadow-soft transition active:scale-95 ${dancing && active !== null && active >= 8 ? "stage-bop" : ""}`}><span aria-hidden="true" className="text-4xl">🥁</span><span className="mt-1 text-xs font-bold">Tap drum</span></button>
      <div className={`relative z-10 rounded-[3rem] bg-white px-4 pt-3 shadow-soft ${dancing ? "stage-dance" : ""}`}><img src="/music/sade-stage.png" alt="Sade smiling on her musical stage" width="140" height="182" className="h-44 w-32 object-contain sm:h-52 sm:w-40" /></div>
      <button type="button" onClick={piano} aria-label="Play the stage piano" className={`stage-instrument relative z-20 mb-5 flex min-h-20 min-w-20 flex-col items-center rounded-full border-b-4 border-sky-300 bg-sky-200 p-4 shadow-soft transition active:scale-95 ${dancing && active !== null && active < 8 ? "stage-bop" : ""}`}><span aria-hidden="true" className="text-4xl">🎹</span><span className="mt-1 text-xs font-bold">Tap piano</span></button>
      <span aria-hidden="true" className={`absolute right-12 top-1 text-4xl text-violet-600 ${dancing ? "stage-bop" : ""}`}>♪</span><span aria-hidden="true" className="absolute left-16 top-5 text-2xl text-rose-500">✦</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-1 bottom-1 h-10 rounded-[50%] bg-violet-300/60" />
    </div>
    <p className="stage-reduced-motion mb-2 hidden text-center text-sm text-muted">Movement is limited by your device’s reduced-motion setting. The instruments still play.</p>
    <p className="text-center font-display text-base font-medium text-violet-900">{band ? "The band is playing—your turn to shine!" : sparks ? "Look at all the music you’re making!" : "I can try. I can create. I can make music!"}</p>
  </section>;
}
