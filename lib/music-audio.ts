import { NOTES, type Instrument, type SongHit } from "./music.ts";

/** The same synthesis path powers live instruments and offline WAV exports. */
export function synthesize(ctx: BaseAudioContext, destination: AudioNode, index: number, instrument: Instrument = "piano", at = ctx.currentTime, voices?: Set<AudioScheduledSourceNode>) {
  const gain = ctx.createGain(); gain.connect(destination);
  const track = (source: AudioScheduledSourceNode, extra?: AudioNode) => {
    voices?.add(source);
    source.onended = () => { voices?.delete(source); source.disconnect(); extra?.disconnect(); if (!extra || index >= 8) gain.disconnect(); };
  };
  if (index < 8) {
    const osc = ctx.createOscillator();
    osc.type = instrument === "synth" ? "sine" : instrument === "bells" || instrument === "xylophone" ? "sine" : "triangle";
    osc.frequency.value = NOTES[index].frequency;
    const duration = instrument === "bells" ? 1.4 : instrument === "xylophone" ? 0.45 : 0.9;
    const attack = instrument === "synth" ? 0.07 : 0.012;
    gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(0.65, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, at + duration);
    osc.connect(gain); track(osc); osc.start(at); osc.stop(at + duration + 0.02);
    if (instrument === "bells" || instrument === "xylophone") {
      const overtone = ctx.createOscillator(); const overtoneGain = ctx.createGain();
      overtone.frequency.value = NOTES[index].frequency * (instrument === "bells" ? 2.76 : 3);
      overtoneGain.gain.setValueAtTime(0.12, at); overtoneGain.gain.exponentialRampToValueAtTime(0.001, at + duration * 0.5);
      overtone.connect(overtoneGain); overtoneGain.connect(destination); track(overtone, overtoneGain);
      overtone.start(at); overtone.stop(at + duration);
    }
  } else if (index === 8) {
    const osc = ctx.createOscillator(); osc.frequency.setValueAtTime(150, at); osc.frequency.exponentialRampToValueAtTime(45, at + 0.18);
    gain.gain.setValueAtTime(0.95, at); gain.gain.exponentialRampToValueAtTime(0.001, at + 0.28);
    osc.connect(gain); track(osc); osc.start(at); osc.stop(at + 0.3);
  } else {
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // A repeatable noise source makes exports match the instrument's texture.
    let seed = 12345;
    for (let i = 0; i < data.length; i++) { seed = (seed * 16807) % 2147483647; data[i] = seed / 2147483647 * 2 - 1; }
    const source = ctx.createBufferSource(); source.buffer = buffer;
    const filter = ctx.createBiquadFilter(); filter.type = "highpass"; filter.frequency.value = index === 9 ? 900 : 6000;
    gain.gain.setValueAtTime(index === 9 ? 0.55 : 0.3, at); gain.gain.exponentialRampToValueAtTime(0.001, at + (index === 9 ? 0.16 : 0.07));
    source.connect(filter); filter.connect(gain); track(source, filter); source.start(at);
  }
}

export function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const buffer = new ArrayBuffer(44 + samples.length * 2); const view = new DataView(buffer);
  const text = (offset: number, value: string) => [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true); text(8, "WAVE"); text(12, "fmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); text(36, "data"); view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) => { const s = Math.max(-1, Math.min(1, sample)); view.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, true); });
  return buffer;
}
export async function downloadSong(hits: SongHit[], filename = "my-sades-world-song.wav") {
  if (!hits.length) return;
  const offset = Math.min(...hits.map(h => h.time)); const duration = (Math.max(...hits.map(h => h.time)) - offset) / 1000 + 2;
  const ctx = new OfflineAudioContext(1, Math.ceil(duration * 44100), 44100);
  const gain = ctx.createGain(); gain.gain.value = 0.18; gain.connect(ctx.destination);
  for (const hit of hits) synthesize(ctx, gain, hit.sound, hit.instrument, (hit.time - offset) / 1000);
  const rendered = await ctx.startRendering();
  const url = URL.createObjectURL(new Blob([encodeWav(rendered.getChannelData(0), rendered.sampleRate)], { type: "audio/wav" }));
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
