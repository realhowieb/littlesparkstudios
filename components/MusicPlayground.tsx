"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Square, RotateCcw, Sparkles, Drum, Piano, Headphones, Download } from "lucide-react";
import { NOTES, ECHO_PATTERNS, matchesRhythm, type SongHit, INSTRUMENTS, type Instrument, BAND_STYLES } from "@/lib/music";

import { KeepSong, MusicShelfPanel, MusicShelfProvider } from "./MusicShelf";
import type { SavedSong } from "@/lib/music-shelf";
import MusicStage from "./MusicStage";
import MusicExtras from "./MusicExtras";
import FinishMySong from "./FinishMySong";
import MusicAdventures, { type Adventure } from "./MusicAdventures";
import { synthesize, downloadSong } from "@/lib/music-audio";

type Mode = "play" | "echo" | "count" | "tempo" | "finish" | Adventure;
const GAMES: { id: Mode; title: string; subtitle: string; icon: string }[] = [
  { id: "play", title: "Make a song", subtitle: "Your sounds. Your little masterpiece.", icon: "♫" },
  { id: "finish", title: "Finish my song", subtitle: "Sade starts. You dream up the ending.", icon: "♬" },
  { id: "guided", title: "Glowing keys", subtitle: "Learn a little tune with Sade.", icon: "✧" },
  { id: "beats", title: "Build a beat", subtitle: "Tap, loop and make it yours.", icon: "▦" },
  { id: "colors", title: "Musical colors", subtitle: "Play a rainbow of sound.", icon: "◒" },
  { id: "sing", title: "Sing with Sade", subtitle: "Familiar favorites. Your happy voice.", icon: "♪" },
  { id: "echo", title: "Copy my beat", subtitle: "Listen, then tap it back.", icon: "✦" },
  { id: "count", title: "Count the beats", subtitle: "How many did you hear?", icon: "123" },
  { id: "tempo", title: "Fast or slow?", subtitle: "Listen to the speed of the beat.", icon: "↝" },
];
const BUTTON = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 font-display font-semibold disabled:opacity-45 disabled:cursor-not-allowed transition active:scale-95";

const GROUPS = [
  { id: "play", label: "Play", intro: "Explore sounds and sing with Sade.", icon: "♫", modes: ["play", "sing"] },
  { id: "learn", label: "Learn", intro: "Little lessons for curious listening ears.", icon: "✦", modes: ["guided", "colors", "echo", "count", "tempo"] },
  { id: "create", label: "Create", intro: "Make something yours—and keep it on your music shelf.", icon: "♬", modes: ["play", "beats", "finish"] },
] as const;
type Group = typeof GROUPS[number]["id"];
export default function MusicPlayground() { return <MusicShelfProvider><Playground /></MusicShelfProvider>; }
function Playground() {
  const audioEpoch = useRef(0);
  const context = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);
  const voices = useRef(new Set<AudioScheduledSourceNode>());
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const songRef = useRef<SongHit[]>([]);
  const recordStart = useRef<number | null>(null);
  const taps = useRef<number[]>([]);
  const expected = useRef<number[]>([]);
  const answer = useRef<number | string>(0);
  const round = useRef(0);
  const bandTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const bandHit = useRef<(index: number) => void>(() => {});
  const [band, setBand] = useState("off");
  const [group, setGroup] = useState<Group>("play");
  const [songName, setSongName] = useState("My little song");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [pendingSong, setPendingSong] = useState<SavedSong | null>(null);
  const [mode, setMode] = useState<Mode>("play");
  const [instrument, setInstrument] = useState<Instrument>("piano");
  const [saving, setSaving] = useState(false);
  const [voiceGuide, setVoiceGuide] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(45);
  const [stageBeat, setStageBeat] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [song, setSong] = useState<SongHit[]>([]);
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState<"ready" | "listen" | "answer" | "done">("ready");
  const [message, setMessage] = useState("Hello, music maker! Pick a key and let’s play.");
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (master.current && context.current) master.current.gain.setTargetAtTime(muted ? 0 : volume / 100 * 0.45, context.current.currentTime, 0.02);
  }, [muted, volume]);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (voiceGuide && !muted) {
      const speech = new SpeechSynthesisUtterance(message); speech.rate = 0.85; speech.volume = volume / 100;
      window.speechSynthesis.speak(speech);
    }
    return () => window.speechSynthesis.cancel();
  }, [message, voiceGuide, muted, volume]);
  useEffect(() => {
    const style = BAND_STYLES.find(s => s.id === band);
    if (!style) return;
    let alive = true; let step = 0;
    const tick = () => {
      if (!alive) return;
      style.grid.forEach((row, i) => { if (row[step]) bandHit.current(i + 8); });
      step = (step + 1) % 8;
      bandTimers.current.push(setTimeout(tick, 60000 / style.bpm / 2));
    };
    tick();
    bandTimers.current.push(setTimeout(() => { setBand("off"); setMessage("What a lovely concert! Your band is taking a little rest."); }, 60000));
    return () => { alive = false; bandTimers.current.forEach(clearTimeout); bandTimers.current = []; };
  }, [band]);
  useEffect(() => () => {
    bandTimers.current.forEach(clearTimeout);
    timers.current.forEach(clearTimeout);
    void context.current?.close();
  }, []);

  async function audio() {
    try {
      if (!context.current) {
        context.current = new AudioContext();
        master.current = context.current.createGain();
        master.current.gain.value = muted ? 0 : volume / 100 * 0.45;
        master.current.connect(context.current.destination);
      }
      if (context.current.state === "suspended") await context.current.resume();
      return context.current;
    } catch {
      setMessage("Sound couldn’t start. Try opening this page in Safari or Chrome, then tap again.");
      return null;
    }
  }
  function later(fn: () => void, ms: number) { timers.current.push(setTimeout(fn, ms)); }
  function stop() {
    setPlayingId(null);
    setBand("off"); bandTimers.current.forEach(clearTimeout); bandTimers.current = [];
    audioEpoch.current++;
    timers.current.forEach(clearTimeout); timers.current = [];
    recordStart.current = null; setRecording(false); setBusy(false); setActive(null);
    voices.current.forEach(voice => { try { voice.stop(); } catch {} });
    voices.current.clear();
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  async function sound(index: number, chosen: Instrument = instrument) {
    const epoch = audioEpoch.current;
    const ctx = await audio();
    if (!ctx || !master.current || epoch !== audioEpoch.current || index < 0) return;
    synthesize(ctx, master.current, index, chosen, ctx.currentTime, voices.current);
    setStageBeat(beat => beat + 1);
    setActive(index); later(() => setActive(current => current === index ? null : current), 180);
  }
  async function saveSong() {
    setSaving(true);
    try { await downloadSong(song); setMessage("Your song is ready to keep! Ask a grown-up to find it in downloads."); }
    catch { setMessage("This browser couldn’t save the song. Please try Safari or Chrome with a grown-up."); }
    finally { setSaving(false); }
  }
  function hit(index: number) {
    void sound(index);
    if (recordStart.current !== null && songRef.current.length < 64) {
      const hit = { sound: index, time: performance.now() - recordStart.current, instrument };
      songRef.current = [...songRef.current, hit]; setSong(songRef.current);
      if (songRef.current.length === 64) { recordStart.current = null; setRecording(false); setMessage("Your song is ready! Tap play to hear it."); }
    }
  }
  bandHit.current = hit;
  function select(next: Mode) {
    stop(); setMode(next); setPhase("ready"); setProgress(0);
    setMessage(next === "play" ? "Hello, music maker! Pick a key and let’s play." : next === "beats" ? "Let’s build a beat! Tap squares, then loop your rhythm." : ["guided", "colors", "sing", "finish"].includes(next) ? "Let’s explore a little melody together. Pick a tune and press play!" : "Tap Listen. Let’s discover a beat together!");
  }
  async function listen() {
    stop();
    if (!await audio()) return;
    setBusy(true); setPhase("listen"); setProgress(0); taps.current = [];
    setMessage("Listening ears on… here comes the beat!");
    let pattern: number[];
    if (mode === "echo") pattern = ECHO_PATTERNS[round.current % ECHO_PATTERNS.length];
    else if (mode === "count") { const count = 2 + round.current % 4; answer.current = count; pattern = Array.from({ length: count }, (_, i) => i * 600); }
    else { const fast = round.current % 2 === 0; answer.current = fast ? "fast" : "slow"; pattern = Array.from({ length: 4 }, (_, i) => i * (fast ? 280 : 850)); }
    expected.current = pattern;
    pattern.forEach((time, i) => later(() => { void sound(8); setProgress(i + 1); }, time + 500));
    later(() => { setBusy(false); setPhase("answer"); setProgress(0); setMessage(mode === "echo" ? "Your turn! Tap the big drum to copy the beat." : mode === "count" ? "How many beats did you hear?" : "Was that beat fast or slow?"); }, pattern[pattern.length - 1] + 1050);
  }
  function finish(correct: boolean) {
    setPhase("done"); round.current += 1;
    if (correct) { setStars(s => s + 1); setMessage("You did it! Your listening ears are shining. ✨"); }
    else setMessage("Good exploring! Let’s listen and try another beat. You can do it!");
  }
  function tapEcho() {
    if (phase !== "answer") return;
    hit(8); taps.current.push(performance.now()); setProgress(taps.current.length);
    if (taps.current.length === expected.current.length) finish(matchesRhythm(expected.current, taps.current));
  }
  function record() {
    stop(); songRef.current = []; setSong([]); setSongName("My little song"); recordStart.current = performance.now(); setRecording(true);
    setMessage("You’re the composer! Play keys and drums, or choose a backing band to record it too. You have up to 30 seconds.");
    later(() => { recordStart.current = null; setRecording(false); setMessage("Your song is ready! Tap play to hear it."); }, 30000);
  }
  async function playHits(hits: SongHit[], id: string | null = null) {
    stop(); if (!await audio() || !hits.length) return;
    setBusy(true); setPlayingId(id); setMessage("Now playing: your little masterpiece!");
    const offset = hits[0].time;
    hits.forEach(hit => later(() => { void sound(hit.sound, hit.instrument); }, hit.time - offset));
    later(() => { setBusy(false); setPlayingId(null); setMessage("That song is all yours. Play it again or make a new one!"); }, hits[hits.length - 1].time - offset + 1600);
  }
  function playSong() { return playHits(song); }
  useEffect(() => {
    if (!pendingSong) return;
    void playHits(pendingSong.hits, pendingSong.id);
    setPendingSong(null);
  }, [pendingSong]);
  function chooseGroup(next: Group) {
    setGroup(next); select(GROUPS.find(g => g.id === next)!.modes[0]);
  }
  function openSaved(saved: SavedSong) {
    setGroup("create"); select("play"); setSong(saved.hits); songRef.current = saved.hits; setSongName(saved.title);
    setMessage(`Opened “${saved.title}”. Play it again, or download a copy.`);
    requestAnimationFrame(() => document.getElementById("music-activity")?.scrollIntoView({behavior:"smooth",block:"start"}));
  }
  async function playSaved(saved: SavedSong) {
    if (!await audio()) return;
    setGroup("create"); select("play"); setPendingSong(saved);
  }


  return <div className="music-playground mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
    <section className="relative overflow-hidden rounded-[2rem] bg-[#eee7ff] px-6 py-8 sm:px-10 sm:py-10">
      <div className="pointer-events-none absolute -right-5 top-5 rotate-12 font-display text-[160px] leading-none text-violet-300/50 sm:right-12" aria-hidden="true">♫</div>
      <p className="relative text-sm font-bold uppercase tracking-[0.16em] text-violet-800">Little Spark Studios · Let’s make some noise</p>
      <h1 className="relative mt-3 max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">Sade’s Music<br /><span className="text-violet-700">Playground</span><span className="text-coral">.</span></h1>
      <p className="relative mt-4 max-w-lg text-lg text-muted">Little hands. Big sounds. A whole world of music to discover.</p>
      <div className="relative mt-6 flex flex-wrap gap-2 text-sm font-semibold"><span className="rounded-full bg-white/80 px-3 py-2">Ages 3–6 + a grown-up</span><span className="rounded-full bg-white/80 px-3 py-2">Free to play</span><span className="rounded-full bg-white/80 px-3 py-2">No sign-up</span></div>
    </section>

    <MusicStage active={active} beat={stageBeat} band={band !== "off"} sparks={stars} onPlay={index => { if (mode === "play" && !busy) hit(index); else void sound(index); }} />

    <div className="my-7 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2 font-display text-lg font-medium"><Sparkles className="text-amber-600" aria-hidden="true" /> {stars === 0 ? "Every little try is a spark" : `${stars} musical ${stars === 1 ? "spark" : "sparks"} today!`}</div>
      <div className="flex items-center gap-3 rounded-full border border-charcoal/10 bg-white px-3 py-2"><button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-ivory" onClick={() => setMuted(v => !v)} aria-label={muted ? "Turn sound on" : "Mute sound"} aria-pressed={muted}>{muted ? <VolumeX /> : <Volume2 />}</button><label className="sr-only" htmlFor="music-volume">Volume</label><input id="music-volume" className="w-24 accent-violet-600" type="range" min="0" max="75" value={volume} onChange={e => setVolume(Number(e.target.value))} /></div>
    </div>

    <nav aria-label="Music playground sections" className="grid grid-cols-3 gap-3">
      {GROUPS.map(item => <button key={item.id} aria-pressed={group === item.id} onClick={() => chooseGroup(item.id)} className={`min-h-20 rounded-2xl border-2 px-3 py-4 font-display text-xl font-semibold transition sm:text-2xl ${group === item.id ? "border-violet-600 bg-violet-100 shadow-soft" : "border-charcoal/10 bg-white hover:border-violet-300"}`}><span aria-hidden="true" className="mr-2 text-violet-700">{item.icon}</span>{item.label}</button>)}
    </nav>
    <div className="my-5 flex flex-wrap items-center justify-between gap-3"><p className="text-muted">{GROUPS.find(item => item.id === group)?.intro}</p><button className="min-h-11 rounded-full border border-violet-200 bg-white px-4 font-semibold text-violet-800" onClick={() => { if(group!=="create")chooseGroup("create");requestAnimationFrame(()=>document.getElementById("music-shelf")?.scrollIntoView({behavior:"smooth",block:"start"})); }}>My Music Shelf ↓</button></div>
    <div className={`grid grid-cols-2 gap-3 ${group === "play" ? "sm:grid-cols-2" : "lg:grid-cols-3"}`} aria-label={`${group} activities`}>
      {GAMES.filter(game => (GROUPS.find(item => item.id === group)!.modes as readonly string[]).includes(game.id)).map(game => <button key={game.id} onClick={() => select(game.id)} aria-pressed={mode === game.id} className={`rounded-2xl border-2 p-4 text-left transition ${mode === game.id ? "border-violet-600 bg-violet-50 shadow-soft" : "border-charcoal/10 bg-white hover:border-violet-300"}`}><span className="mb-2 block font-display text-2xl text-violet-700" aria-hidden="true">{game.icon}</span><span className="block font-display text-lg font-semibold">{game.id === "play" ? group === "create" ? "Record a song" : "Explore instruments" : game.title}</span><span className="mt-1 hidden text-sm text-muted sm:block">{game.subtitle}</span></button>)}
    </div>

    <section id="music-activity" className="mt-5 rounded-[2rem] border border-charcoal/10 bg-white p-4 shadow-soft sm:p-8" aria-label={GAMES.find(g => g.id === mode)?.title}>
      <div className="mb-7 flex min-h-20 items-center gap-3 rounded-2xl bg-[#fff8df] p-4"><span role="img" aria-label="Sade in her yellow dress" className="sade-guide-portrait h-24 w-24 shrink-0" /><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-violet-800">Create with Sade</p><p role="status" className="font-display text-lg font-medium">{message}</p><button aria-pressed={voiceGuide} onClick={() => setVoiceGuide(v => !v)} className="mt-2 min-h-11 text-sm font-semibold text-violet-800 underline">{voiceGuide ? "Turn spoken guide off" : "Read directions aloud"}</button><span className="ml-2 text-xs text-muted">Device voice</span></div></div>
      {muted && <p className="mb-4 text-sm font-semibold text-violet-800">Sound is muted. Tap the speaker above when you’re ready to listen.</p>}
      <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Choose an instrument"><span className="mr-1 text-sm font-semibold">Your sound</span>{INSTRUMENTS.map(item => <button key={item.id} aria-pressed={instrument === item.id} onClick={() => setInstrument(item.id)} className={`min-h-12 rounded-full border-2 px-4 py-2 font-display font-medium ${instrument === item.id ? "border-violet-600 bg-violet-50" : "border-charcoal/10"}`}><span aria-hidden="true">{item.icon} </span>{item.label}</button>)}</div>
      {mode === "finish" ? <FinishMySong sound={sound} stop={stop} later={later} instrument={instrument} say={setMessage} celebrate={() => setStars(s => s + 1)} /> : (["guided", "beats", "colors", "sing"] as string[]).includes(mode) ? <MusicAdventures key={mode} mode={mode as Adventure} sound={sound} stop={stop} later={later} instrument={instrument} say={setMessage} celebrate={() => setStars(s => s + 1)} /> : mode === "play" ? <>
        <div className="mb-6 rounded-2xl bg-sky-50 p-5"><h2 className="text-xl font-semibold">Your little backing band</h2><p className="mt-2 text-sm text-muted">Choose a rhythm and play along. Start recording first to include the band in your song.</p><div className="mt-4 flex flex-wrap gap-2">{BAND_STYLES.map(style => <button key={style.id} disabled={busy} aria-pressed={band === style.id} onClick={() => { void audio(); setBand(style.id); setMessage(`${style.label} is ready. Play along with your band!`); }} className={`min-h-12 rounded-full border-2 px-4 py-2 font-display font-medium disabled:opacity-40 ${band === style.id ? "border-sky-700 bg-sky-200" : "border-sky-200 bg-white"}`}>{style.label}</button>)}<button disabled={band === "off"} onClick={() => setBand("off")} className="min-h-12 rounded-full bg-charcoal px-4 py-2 font-semibold text-white disabled:opacity-40">Stop band</button></div><p className="mt-3 text-xs text-muted">Quiet rhythm accompaniment · Stops after one minute · Stop or change it anytime</p></div>
        <div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 text-xl font-semibold"><Piano aria-hidden="true" /> Rainbow piano</h2><span className="text-sm text-muted">Tap to play</span></div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 rounded-3xl bg-[#252039] p-2.5 sm:gap-2 sm:p-4">
          {NOTES.map((note, i) => <button key={i} onPointerDown={e => { if (e.button !== 0) return; e.preventDefault(); hit(i); }} onClick={e => { if (e.detail === 0) hit(i); }} aria-label={`Play ${note.name}${i === 7 ? " high" : ""}, ${note.solfege}`} style={{ backgroundColor: note.color }} className={`flex h-28 touch-none flex-col items-center justify-end rounded-b-xl rounded-t-md border-b-[6px] border-black/15 pb-5 text-charcoal transition sm:h-52 ${active === i ? "translate-y-1 brightness-110 border-b-2" : ""}`}><span className="font-display text-xl font-semibold sm:text-3xl">{note.name}</span><span className="mt-1 text-[10px] font-semibold sm:text-sm">{note.solfege}</span></button>)}
        </div>
        <h2 className="mb-4 mt-8 flex items-center gap-2 text-xl font-semibold"><Drum aria-hidden="true" /> A little rhythm</h2>
        <div className="grid grid-cols-3 gap-3">{[{ name: "Boom", sub: "Big drum", color: "bg-rose-100 border-rose-300" }, { name: "Clap", sub: "Snare", color: "bg-sky-100 border-sky-300" }, { name: "Tss", sub: "Hi-hat", color: "bg-amber-100 border-amber-300" }].map((pad, i) => <button key={pad.name} onPointerDown={e => { if (e.button !== 0) return; e.preventDefault(); hit(i + 8); }} onClick={e => { if (e.detail === 0) hit(i + 8); }} aria-label={`Play ${pad.sub}`} className={`min-h-28 touch-none rounded-3xl border-b-[6px] p-3 transition ${pad.color} ${active === i + 8 ? "scale-95 brightness-110" : ""}`}><span className="block font-display text-2xl font-semibold">{pad.name}!</span><span className="text-xs sm:text-sm">{pad.sub}</span></button>)}</div>
        <div className="mt-8 rounded-2xl bg-ivory p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-semibold">My little song</h2><p className="mt-1 text-sm text-muted">{recording ? `Recording… ${song.length} sounds` : song.length ? `${song.length} sounds, made by you.` : "Record your piano and drum sounds. Then listen back!"}</p></div><div className="flex flex-wrap gap-2">{recording || busy ? <button className={`${BUTTON} bg-charcoal text-white`} onClick={() => { stop(); setMessage("All stopped. Ready when you are!"); }}><Square size={17} />Stop</button> : <button className={`${BUTTON} bg-coral text-charcoal`} onClick={record}><span className="h-3 w-3 rounded-full bg-rose-800" />{song.length ? "New song" : "Record"}</button>}<button className={`${BUTTON} bg-sunflower`} disabled={!song.length || recording || busy} onClick={playSong}><Play size={18} />Play song</button><button className={`${BUTTON} bg-violet-700 text-white`} disabled={!song.length || recording || busy || saving} onClick={saveSong}><Download size={18} />{saving ? "Saving…" : "Save WAV"}</button><button className={`${BUTTON} border border-charcoal/20`} disabled={!song.length || recording || busy} onClick={() => { setSong([]); songRef.current = []; setMessage("A fresh start for a brand-new song!"); }} aria-label="Clear song"><RotateCcw size={18} /></button></div></div><KeepSong hits={song} defaultTitle={songName} disabled={recording || busy} /><p className="mt-3 text-xs text-muted">Up to 30 seconds · Keep on your shelf or download a WAV · Refreshing clears unsaved music</p></div>
      </> : <div className="mx-auto max-w-xl py-3 text-center">
        <Headphones className="mx-auto mb-4 h-9 w-9 text-violet-600" aria-hidden="true" /><h2 className="text-3xl font-semibold">{GAMES.find(g => g.id === mode)?.title}</h2>
        <p className="mb-6 mt-3 text-muted">{mode === "echo" ? "Hear the rhythm, then copy its timing on the big drum." : mode === "count" ? "Count each drumbeat. Pick the number you heard." : "Some beats hurry. Some take their time. Can you hear the difference?"}</p>
        <div className="mb-6 flex h-10 justify-center gap-3" aria-label={`${progress} beats`} >{Array.from({ length: phase === "ready" ? 4 : expected.current.length || 4 }, (_, i) => <span key={i} className={`h-8 w-8 rounded-full border-2 ${i < progress ? "border-violet-600 bg-violet-500" : "border-violet-200 bg-violet-50"}`} />)}</div>
        {(phase === "ready" || phase === "done") && <button className={`${BUTTON} bg-violet-700 text-white`} onClick={listen}><Play size={19} />{phase === "done" ? "Another beat" : "Listen"}</button>}
        {phase === "listen" && <button className={`${BUTTON} bg-charcoal text-white`} onClick={() => { stop(); setPhase("ready"); setMessage("Let’s take a breath. Tap Listen when you’re ready."); }}><Square size={18} />Stop</button>}
        {phase === "answer" && <>{mode === "echo" ? <button className="mx-auto flex h-44 w-44 touch-none flex-col items-center justify-center rounded-full border-8 border-rose-200 bg-coral shadow-soft active:scale-95" onPointerDown={e => { e.preventDefault(); tapEcho(); }} onClick={e => { if (e.detail === 0) tapEcho(); }}><Drum size={36} /><span className="mt-2 font-display text-2xl font-semibold">Tap!</span></button> : <div className="flex flex-wrap justify-center gap-3">{(mode === "count" ? [2, 3, 4, 5] : ["slow", "fast"]).map(value => <button className={`${BUTTON} min-w-16 bg-sunflower text-xl capitalize`} key={value} onClick={() => finish(value === answer.current)}>{value}</button>)}</div>}<button className="mt-6 min-h-12 rounded-full px-5 font-semibold text-violet-700 underline" onClick={listen}>Hear it again</button></>}
      </div>}
    </section>
    {group === "create" && <MusicShelfPanel onOpen={openSaved} onPlay={playSaved} onStop={stop} playingId={playingId} />}
    <MusicExtras />
    <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted">A little note for grown-ups: start with a low volume and explore together. There’s no timer to beat and no score to lose—just listening, trying and making something joyful.</p>
  </div>;
}
