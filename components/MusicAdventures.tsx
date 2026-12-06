"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Play, Square } from "lucide-react";
import { beatHits, COLOR_NAMES, COLOR_PATTERNS, LITTLE_SONGS, NOTES, type Instrument, type SongHit, melodyHits, melodyLength } from "@/lib/music";
import { KeepSong } from "./MusicShelf";
import { downloadSong } from "@/lib/music-audio";
export type Adventure = "guided" | "beats" | "colors" | "sing";
const BTN = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-700 px-5 py-3 font-display font-semibold text-white disabled:opacity-40";
const INITIAL_BEAT = [[true, false, false, false, true, false, false, false], [false, false, true, false, false, false, true, false], [true, false, true, false, true, false, true, false]];
export default function MusicAdventures({ mode, sound, stop, later, instrument, say, celebrate }: {
  mode: Adventure; sound: (index: number, instrument?: Instrument) => Promise<void>; stop: () => void;
  later: (callback: () => void, ms: number) => void; instrument: Instrument; say: (text: string) => void; celebrate: () => void;
}) {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [lit, setLit] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [grid, setGrid] = useState(INITIAL_BEAT.map(row => [...row]));
  const [bpm, setBpm] = useState(100);
  const [saving, setSaving] = useState(false);
  const [colorRound, setColorRound] = useState(0);
  const generation = useRef(0);
  const beatGrid = useRef(grid); beatGrid.current = grid;
  const beatTempo = useRef(bpm); beatTempo.current = bpm;
  const beatRunning = useRef(false);
  const song = LITTLE_SONGS[selected];
  const colors = COLOR_PATTERNS[colorRound % COLOR_PATTERNS.length];
  useEffect(() => () => { generation.current++; beatRunning.current = false; stop(); }, []); // Stops audio and pending lights on activity change.
  function halt() { generation.current++; beatRunning.current = false; stop(); setPlaying(false); setLit(null); }
  async function save(hits: SongHit[], filename: string) {
    setSaving(true);
    try { await downloadSong(hits, filename); say("Your music is ready to keep! Ask a grown-up to find the WAV file in downloads."); }
    catch { say("This browser couldn’t save the song. Please try Safari or Chrome with a grown-up."); }
    finally { setSaving(false); }
  }
  function tuneHits(): SongHit[] { return melodyHits(song,instrument); }
  async function example() {
    halt(); const run = generation.current; setReady(false); setStep(0); setPlaying(true);
    const notes = mode === "colors" ? colors : song.notes;
    say(mode === "sing" ? "Sing together! Follow the words as Sade’s melody plays." : "Watch the glowing keys and listen. Then it’s your turn!");
    // Unlock audio within the user's gesture, before scheduling subsequent sounds.
    await sound(notes[0], instrument);
    if (generation.current !== run) return;
    setLit(0);
    const timed = mode === "colors" ? notes.map((sound,i)=>({sound,time:i*650})) : melodyHits(song,instrument);
    timed.slice(1).forEach((hit,i) => later(() => { void sound(hit.sound,instrument); setLit(i+1); },hit.time));
    later(() => { setLit(null); setPlaying(false); setReady(true); if (mode === "sing") { celebrate(); say("What a lovely song! Sing it again, or try playing the melody yourself."); } else say("Your turn! Tap the glowing key. Take your time."); }, (mode === "colors" ? notes.length*650 : melodyLength(song)) + 250);
  }
  function tap(note: number) {
    void sound(note, instrument);
    if (playing) return;
    const notes = mode === "colors" ? colors : song.notes;
    if (note !== notes[step]) { say(`Keep exploring! Try ${mode === "colors" ? COLOR_NAMES[notes[step]] : `${NOTES[notes[step]].name}, ${NOTES[notes[step]].solfege}`}.`); return; }
    if (step + 1 === notes.length) {
      celebrate(); setStep(0); setReady(false); say(mode === "colors" ? "You made a rainbow of sound! Try a new color pattern." : "You played the whole tune! Sade says: I can try, and I can create!");
    } else { setStep(step + 1); setReady(true); }
  }
  async function loopBeat() {
    halt(); const run = generation.current; beatRunning.current = true; setPlaying(true);
    // Start the first step immediately to unlock sound; later steps use the current grid.
    const first = beatGrid.current.map((row, i) => row[0] ? i + 8 : -1).filter(i => i >= 0);
    await sound(-1);
    if (generation.current !== run) return;
    first.forEach(note => void sound(note)); setLit(0);
    let cursor = 1;
    const next = () => {
      if (!beatRunning.current || generation.current !== run) return;
      setLit(cursor);
      beatGrid.current.forEach((row, i) => { if (row[cursor]) void sound(i + 8); });
      cursor = (cursor + 1) % 8;
      later(next, 60000 / beatTempo.current / 2);
    };
    later(next, 60000 / beatTempo.current / 2);
    say("Your beat is looping! Switch squares on and off to change the rhythm.");
  }
  if (mode === "beats") return <div>
    <h2 className="text-3xl font-semibold">Build a little beat</h2><p className="mt-2 text-muted">Tap squares to add sounds. Each column is one little step. Swipe across the grid on small screens.</p>
    <div className="my-6 overflow-x-auto rounded-2xl bg-violet-50 p-3 sm:p-5"><div className="min-w-[480px]">
      <div className="mb-2 grid grid-cols-[3.5rem_repeat(8,minmax(0,1fr))] gap-1.5 text-center text-xs font-bold"><span /><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span></div>
      {["Boom", "Clap", "Tss"].map((name, row) => <div key={name} className="mb-2 grid grid-cols-[3.5rem_repeat(8,minmax(0,1fr))] items-center gap-1.5"><span className="font-display text-sm font-medium">{name}</span>{grid[row].map((on, col) => <button key={col} aria-label={`${name}, step ${col + 1}`} aria-pressed={on} onClick={() => setGrid(g => g.map((r, i) => i === row ? r.map((v, j) => j === col ? !v : v) : r))} className={`h-12 rounded-lg border-2 transition ${on ? "border-violet-700 bg-violet-600 text-white" : "border-violet-200 bg-white"} ${lit === col ? "ring-2 ring-amber-500 ring-offset-1" : ""}`}><span aria-hidden="true">{on ? "●" : "·"}</span></button>)}</div>)}
    </div></div>
    <label className="mb-5 flex flex-wrap items-center gap-3 font-semibold">Beat speed <input type="range" min="60" max="140" step="10" value={bpm} onChange={e => setBpm(Number(e.target.value))} className="accent-violet-700" /><span>{bpm} BPM</span></label>
    <div className="flex flex-wrap gap-3"><button className={BTN} onClick={playing ? halt : loopBeat}>{playing ? <Square size={18} /> : <Play size={18} />}{playing ? "Stop beat" : "Loop my beat"}</button><button className={`${BTN} bg-charcoal`} disabled={saving || !grid.some(r => r.some(Boolean))} onClick={() => save(beatHits(grid, bpm, 4), "sades-world-my-beat.wav")}><Download size={18} />{saving ? "Saving…" : "Save beat"}</button><button className="min-h-12 rounded-full border border-charcoal/20 px-5 font-semibold" onClick={() => { halt(); setGrid(INITIAL_BEAT.map(r => [...r])); }}>Start again</button></div>
    <KeepSong hits={beatHits(grid,bpm,4)} defaultTitle="My little beat" disabled={playing} />
  </div>;
  const notes = mode === "colors" ? colors : song.notes;
  const wordStart = notes.length > 16 ? Math.floor((lit ?? (ready ? step : 0)) / 7) * 7 : 0;
  const shownNotes = notes.length > 16 ? notes.slice(wordStart,wordStart+7) : notes;
  const glowingNote = playing && lit !== null ? notes[lit] : ready ? notes[step] : null;
  return <div>
    <h2 className="text-3xl font-semibold">{mode === "colors" ? "Play a rainbow" : mode === "sing" ? "Sade’s sing-along" : "Follow the glowing keys"}</h2>
    <p className="mt-2 text-muted">{mode === "colors" ? "Match colors and sounds. A glowing outline shows your next color." : mode === "sing" ? "Classic favorites and original Little Spark tunes. You and your grown-up are the singers!" : "Listen to a little tune. Then follow the glow, one key at a time."}</p>
    {mode !== "colors" && <div className="my-5 flex flex-wrap gap-2">{LITTLE_SONGS.map((s, i) => <button key={s.title} className={`min-h-12 rounded-full border-2 px-4 font-semibold ${i === selected ? "border-violet-600 bg-violet-50" : "border-charcoal/10"}`} aria-pressed={i === selected} onClick={() => { halt(); setSelected(i); setStep(0); setReady(false); say(`Let’s explore ${s.title}`); }}>{s.title}</button>)}</div>}
    <div className="my-6 flex flex-wrap justify-center gap-2 rounded-2xl bg-violet-50 p-5" aria-label={mode === "colors" ? "Color pattern" : "Song words"}>{shownNotes.map((note, index) => { const i=index+wordStart; return <span key={i} aria-current={lit === i ? "step" : undefined} className={`rounded-xl px-3 py-2 font-display text-xl ${lit === i ? "bg-violet-700 text-white ring-4 ring-sunflower" : "bg-white"}`}>{mode === "colors" ? COLOR_NAMES[note] : song.lyrics[i]}</span>; })}</div>
    <div className="mb-6 flex flex-wrap gap-3"><button className={BTN} onClick={playing ? halt : example}>{playing ? <Square size={18} /> : <Play size={18} />}{playing ? "Stop" : mode === "sing" ? "Play sing-along" : "Hear the tune"}</button>{mode !== "sing" && <button className="min-h-12 rounded-full border border-charcoal/20 px-5 font-semibold" onClick={() => { halt(); setStep(0); setReady(true); say("Follow the glowing key. There’s no hurry!"); }}>Let me try</button>}{mode === "colors" ? <button className="min-h-12 rounded-full border border-charcoal/20 px-5 font-semibold" onClick={() => { halt(); setColorRound(r => r + 1); setStep(0); setReady(false); say("A new rainbow of sounds to explore!"); }}>New colors</button> : <button className={`${BTN} bg-charcoal`} disabled={saving} onClick={() => save(tuneHits(), `sades-world-${song.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.wav`)}><Download size={18} />{saving ? "Saving…" : "Save melody"}</button>}</div>
    <div className="grid grid-cols-4 gap-2 rounded-3xl bg-[#252039] p-3 sm:grid-cols-8">{NOTES.map((note, i) => <button key={i} disabled={playing} aria-label={`Play ${COLOR_NAMES[i]}, ${note.name}${i === 7 ? " high" : ""}${glowingNote === i ? ", next key" : ""}`} onClick={() => tap(i)} style={{ backgroundColor: note.color }} className={`flex min-h-28 flex-col items-center justify-center rounded-xl border-b-4 border-black/20 font-display text-2xl font-semibold disabled:opacity-90 ${glowingNote === i ? "ring-4 ring-white ring-offset-2 ring-offset-violet-800 -translate-y-1" : ""}`}><span>{note.name}</span><span className="text-xs font-sans">{mode === "colors" ? COLOR_NAMES[i] : note.solfege}</span></button>)}</div>
    {mode !== "colors" && <KeepSong hits={tuneHits()} defaultTitle={song.title} disabled={playing} />}
    {mode === "sing" && <p className="mt-4 text-sm text-muted">Instrumental accompaniment with highlighted words; no recorded vocals. Choose “Follow the glowing keys” to learn these melodies.</p>}
  </div>;
}
