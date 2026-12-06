import Link from "next/link";
import { Award, Smartphone } from "lucide-react";

export default function MusicExtras() {
  return <section aria-label="Keep the music going" className="mt-10 grid gap-5 md:grid-cols-2">
    <div className="rounded-3xl border border-violet-100 bg-white p-6 sm:p-8">
      <Smartphone aria-hidden="true" className="mb-3 text-violet-600" />
      <h2 className="text-2xl font-semibold">A little music, one tap away</h2>
      <p className="mt-2 text-muted">Grown-ups: add the playground to your phone’s home screen for next time.</p>
      <details className="mt-4 rounded-2xl bg-violet-50 p-4"><summary className="cursor-pointer font-semibold">iPhone or iPad · Safari</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed"><li>Open this playground in Safari.</li><li>Tap Share (it may be inside the page menu), then Add to Home Screen.</li><li>If offered, turn on Open as Web App. Tap Add.</li></ol>
      </details>
      <details className="mt-3 rounded-2xl bg-sky/20 p-4"><summary className="cursor-pointer font-semibold">Android · Chrome</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed"><li>Open this playground in Chrome.</li><li>Tap the three-dot menu, then Add to Home screen.</li><li>Choose Install or Create shortcut if offered, then follow the confirmation.</li></ol>
      </details>
      <p className="mt-4 text-xs leading-relaxed text-muted">Internet is needed to load the playground. Saved songs stay in the browser or app where you made them; they may not transfer to a home-screen app. Download favorites as WAV files to keep a copy.</p>
    </div>
    <div className="flex flex-col items-start rounded-3xl border border-amber-100 bg-amber-50 p-6 sm:p-8">
      <Award aria-hidden="true" className="mb-3 text-amber-600" />
      <h2 className="text-2xl font-semibold">You’re a little musician!</h2>
      <p className="mt-2 leading-relaxed text-muted">Tried a tune, tapped a beat or made your own sounds? Celebrate the joy of trying with Sade’s Little Musician certificate.</p>
      <p className="mt-4 text-sm text-muted">Add a name, then print or save as a PDF. Every little explorer belongs here—no score needed.</p>
      <Link href="/music/certificate" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-sunflower px-6 font-semibold">Make my certificate →</Link>
    </div>
  </section>;
}
