"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Square, Download } from "lucide-react";
import { NOTES, SONG_STARTERS, completeSong, type Instrument, type SongHit } from "@/lib/music";
import { KeepSong } from "./MusicShelf";
import { downloadSong } from "@/lib/music-audio";
const BTN = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-700 px-5 py-3 font-display font-semibold text-white disabled:opacity-40";
export default function FinishMySong({ sound, stop, later, instrument, say, celebrate }: {
  sound: (index: number, instrument?: Instrument) => Promise<void>; stop: () => void;
  later: (fn: () => void, delay: number) => void; instrument: Instrument; say: (message: string) => void; celebrate: () => void;
}) {
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState<"ready" | "listen" | "create" | "done" | "replay">("ready");
  const [ending, setEnding] = useState<SongHit[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const generation = useRef(0); const hits = useRef<SongHit[]>([]); const started = useRef<number | null>(null);
  const accepting = useRef(false); const introInstrument = useRef<Instrument>(instrument);
  const starter = SONG_STARTERS[selected];
  useEffect(() => () => { generation.current++; accepting.current = false; stop(); }, []);
  function halt() { generation.current++; accepting.current = false; stop(); setLit(null); }
  function finish() {
    if (!hits.current.length) { say("Try one little note first. Every ending is welcome!"); return; }
    halt(); setPhase("done"); celebrate(); say("We made a song together! Your ending is one of a kind.");
  }
  async function begin() {
    halt(); const run = generation.current; hits.current = []; setEnding([]); started.current = null;
    introInstrument.current = instrument; setPhase("listen"); say("I’ll start the tune. You dream up the ending!");
    await sound(starter.notes[0], instrument); if (generation.current !== run) return;
    setLit(starter.notes[0]);
    starter.notes.slice(1).forEach((note, i) => later(() => { void sound(note, instrument); setLit(note); }, (i + 1) * 600));
    later(() => { accepting.current = true; setLit(null); setPhase("create"); say("Your turn! Play any keys you like, then tap My ending is ready."); }, starter.notes.length * 600 + 300);
  }
  function tap(note: number) {
    if (!accepting.current) return;
    const now = performance.now();
    if (started.current === null) { started.current = now; later(finish, 12000); }
    const next = [...hits.current, { sound: note, time: now - started.current, instrument }]; hits.current = next; setEnding(next);
    void sound(note, instrument); setLit(note);
    if (next.length >= 16) finish();
  }
  async function replay() {
    halt(); const run = generation.current; setPhase("replay"); say("Sade’s beginning. Your ending. Our little song!");
    const song = completeSong(starter.notes, hits.current, introInstrument.current);
    await sound(song[0].sound, song[0].instrument); if (generation.current !== run) return;
    setLit(song[0].sound);
    song.slice(1).forEach(hit => later(() => { void sound(hit.sound, hit.instrument); setLit(hit.sound); }, hit.time));
    later(() => { setPhase("done"); setLit(null); }, song[song.length - 1].time + 1600);
  }
  async function save() {
    setSaving(true); try { await downloadSong(completeSong(starter.notes, hits.current, introInstrument.current), "sades-world-our-little-song.wav"); say("Your duet is ready to keep. Ask a grown-up to find it in downloads!"); }
    catch { say("This browser couldn’t save the song. Try Safari or Chrome with a grown-up."); } finally { setSaving(false); }
  }
  return <div>
    <h2 className="text-3xl font-semibold">Finish my song</h2><p className="mt-2 text-muted">Sade plays a beginning. You invent the ending. There are no wrong notes!</p>
    <div className="my-5 flex flex-wrap gap-2">{SONG_STARTERS.map((item, i) => <button key={item.title} aria-pressed={i === selected} onClick={() => { halt(); setSelected(i); setEnding([]); hits.current = []; setPhase("ready"); }} className={`min-h-12 rounded-full border-2 px-4 font-semibold ${i === selected ? "border-violet-600 bg-violet-50" : "border-charcoal/10"}`}>{item.title}</button>)}</div>
    <div className="mb-5 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-violet-50 p-4"><h3 className="font-semibold">Sade’s beginning</h3><p className="mt-2 font-display text-xl">{starter.notes.map(n => NOTES[n].solfege).join(" · ")}</p></div><div className="rounded-2xl bg-amber-50 p-4"><h3 className="font-semibold">Your very own ending</h3><p className="mt-2 font-display text-xl">{ending.length ? ending.map(h => NOTES[h.sound].solfege).join(" · ") : "What will you dream up?"}</p></div></div>
    <div className="mb-6 flex flex-wrap gap-3">{phase === "listen" || phase === "replay" ? <button className={BTN} onClick={() => { halt(); setPhase(hits.current.length ? "done" : "ready"); }}><Square size={18} />Stop</button> : phase === "create" ? <button className={BTN} onClick={finish}>My ending is ready</button> : <button className={BTN} onClick={begin}><Play size={18} />{phase === "done" ? "Make another ending" : "Sade, start the song!"}</button>}{phase === "done" && <><button className={`${BTN} bg-sunflower text-charcoal`} onClick={replay}><Play size={18} />Play our song</button><button className={`${BTN} bg-charcoal`} disabled={saving} onClick={save}><Download size={18} />{saving ? "Saving…" : "Save our song"}</button></>}</div>
    <div className="grid grid-cols-4 gap-2 rounded-3xl bg-[#252039] p-3 sm:grid-cols-8">{NOTES.map((note, i) => <button key={i} disabled={phase !== "create"} onClick={() => tap(i)} aria-label={`Add ${note.name}${i === 7 ? " high" : ""} to my ending`} style={{backgroundColor:note.color}} className={`min-h-28 rounded-xl border-b-4 border-black/20 font-display text-2xl font-semibold disabled:opacity-60 ${lit === i ? "ring-4 ring-white" : ""}`}>{note.name}<span className="block text-xs font-sans">{note.solfege}</span></button>)}</div>
    {phase === "done" && <KeepSong hits={completeSong(starter.notes, ending, introInstrument.current)} defaultTitle={`${starter.title} — my ending`} />}
    <p className="mt-4 text-sm text-muted">Up to 16 notes or 12 seconds after your first note. Save the WAV to keep your duet.</p>
  </div>;
}
