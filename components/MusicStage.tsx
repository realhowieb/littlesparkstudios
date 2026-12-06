"use client";
import { useEffect, useRef, useState } from "react";
import { Drum, Piano, Play, Pause, Music2, Sparkles } from "lucide-react";

export default function MusicStage({ active, beat, band, sparks, onPlay }: {
  active: number | null; beat: number; band: boolean; sparks: number; onPlay: (index: number) => void;
}) {
  const [movement, setMovement] = useState<"auto" | "dance" | "paused">("auto");
  const [responding, setResponding] = useState(false);
  const pianoStep = useRef(0);
  useEffect(() => {
    if (!beat) return;
    setResponding(true);
    const timer = setTimeout(() => setResponding(false), 1600);
    return () => clearTimeout(timer);
  }, [beat]);
  const dancing = movement !== "paused" && (movement === "dance" || responding || band);
  function piano() { const melody = [0, 2, 4, 7]; onPlay(melody[pianoStep.current % melody.length]); pianoStep.current++; }
  return <section aria-label="Sade’s musical stage" className="concert-stage relative my-6 overflow-hidden rounded-[2rem] p-5 text-white shadow-soft sm:p-8">
    <div aria-hidden="true" className="concert-spotlights pointer-events-none absolute inset-0" />
    <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
      <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-200"><Sparkles size={15} aria-hidden="true" /> Your very own concert</p><h2 className="mt-2 text-3xl font-semibold sm:text-4xl">On stage with Sade<span className="text-amber-300">!</span></h2><p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-200">Tap an instrument, make a little music, and watch Sade find her groove.</p></div>
      <button type="button" onClick={() => setMovement(dancing ? "paused" : "dance")} aria-pressed={dancing} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-3 font-display text-sm font-semibold text-slate-900 shadow-soft transition hover:bg-amber-200 active:scale-95">{dancing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}{dancing ? "Pause dancing" : "Let’s dance"}</button>
    </div>

    <div className="concert-performance relative mx-auto mt-4 grid max-w-3xl grid-cols-2 items-end gap-x-4 gap-y-3 pb-7 sm:mt-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
      <div aria-hidden="true" className="concert-floor pointer-events-none absolute inset-x-0 bottom-0 h-20 rounded-[50%]" />
      <div className="relative z-10 col-span-2 row-start-1 mx-auto flex flex-col items-center sm:col-span-1 sm:col-start-2">
        <span aria-hidden="true" className={`concert-note absolute -left-1 top-14 text-3xl text-pink-300 ${dancing ? "concert-note-dancing" : ""}`}>♪</span>
        <span aria-hidden="true" className={`concert-note absolute right-1 top-6 text-4xl text-amber-200 ${dancing ? "concert-note-dancing" : ""}`} style={{animationDelay:"-0.5s"}}>♫</span>
        <div role="img" aria-label={dancing ? "Full-color Sade dancing, stepping and clapping in her yellow dress" : "Sade smiling in her yellow dress, with curly hair puffs and pink sneakers"} className={`sade-dance-sprite ${dancing ? "sade-dance-sprite-playing" : ""}`} />
        <span aria-hidden="true" className={`concert-shadow ${dancing ? "concert-shadow-dancing" : ""}`} />
      </div>
      <button type="button" onClick={() => onPlay(8)} aria-label="Play the stage drum" className={`concert-pad relative z-20 row-start-2 mx-auto mb-1 flex min-h-28 w-full max-w-40 flex-col items-center justify-center rounded-3xl border border-rose-200/70 bg-rose-100 p-4 text-rose-950 shadow-[0_6px_0_#fda4af] transition hover:bg-rose-50 active:translate-y-1 active:shadow-none sm:col-start-1 sm:row-start-1 sm:mb-9 ${responding && active !== null && active >= 8 ? "ring-4 ring-rose-300/60" : ""}`}><Drum size={40} strokeWidth={1.8} aria-hidden="true" /><span className="mt-2 font-display text-lg font-semibold">Tap the drum</span><span className="mt-1 text-xs">Boom, boom!</span></button>
      <button type="button" onClick={piano} aria-label="Play the stage piano" className={`concert-pad relative z-20 row-start-2 mx-auto mb-1 flex min-h-28 w-full max-w-40 flex-col items-center justify-center rounded-3xl border border-sky-200/70 bg-sky-100 p-4 text-sky-950 shadow-[0_6px_0_#7dd3fc] transition hover:bg-sky-50 active:translate-y-1 active:shadow-none sm:col-start-3 sm:row-start-1 sm:mb-9 ${responding && active !== null && active < 8 ? "ring-4 ring-sky-300/60" : ""}`}><Piano size={40} strokeWidth={1.8} aria-hidden="true" /><span className="mt-2 font-display text-lg font-semibold">Tap the piano</span><span className="mt-1 text-xs">Do, mi, sol!</span></button>
    </div>
    <div className="relative z-10 mt-5 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center font-display text-sm font-medium text-amber-100 sm:text-base"><Music2 size={18} className="shrink-0" aria-hidden="true" /><p>{band ? "The band is playing. Your turn to shine!" : sparks ? "Look at all the music we’re making together!" : "I can try. I can create. I can make music!"}</p></div>
    <p className="stage-reduced-motion relative z-10 mt-3 hidden text-center text-xs text-slate-200">Your device limits animation. Sade stays still, and the instruments still play.</p>
  </section>;
}
