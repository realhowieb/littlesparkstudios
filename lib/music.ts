export const NOTES = [
  { name: "C", solfege: "Do", frequency: 261.63, color: "#fda4af" },
  { name: "D", solfege: "Re", frequency: 293.66, color: "#fdba74" },
  { name: "E", solfege: "Mi", frequency: 329.63, color: "#fde047" },
  { name: "F", solfege: "Fa", frequency: 349.23, color: "#86efac" },
  { name: "G", solfege: "Sol", frequency: 392, color: "#7dd3fc" },
  { name: "A", solfege: "La", frequency: 440, color: "#c4b5fd" },
  { name: "B", solfege: "Ti", frequency: 493.88, color: "#f0abfc" },
  { name: "C", solfege: "Do!", frequency: 523.25, color: "#fda4af" },
];
export const ECHO_PATTERNS = [[0, 600, 1200], [0, 300, 900, 1200], [0, 600, 900, 1500]];
/** Compare intervals, allowing a young learner time to begin after the example. */
export function matchesRhythm(expected: number[], actual: number[]) {
  if (expected.length !== actual.length) return false;
  return expected.slice(1).every((time, i) =>
    Math.abs((actual[i + 1] - actual[i]) - (time - expected[i])) <= 260);
}
export type SongHit = { sound: number; time: number; instrument?: Instrument };

export type Instrument = "piano" | "bells" | "xylophone" | "synth";
export const INSTRUMENTS: { id: Instrument; label: string; icon: string }[] = [
  { id: "piano", label: "Piano", icon: "🎹" }, { id: "bells", label: "Bells", icon: "🔔" },
  { id: "xylophone", label: "Xylophone", icon: "🌈" }, { id: "synth", label: "Soft synth", icon: "✨" },
];
export const COLOR_NAMES = ["Red", "Orange", "Yellow", "Green", "Blue", "Purple", "Pink", "Red"];
export const COLOR_PATTERNS = [[0, 2, 4], [3, 1, 5], [4, 2, 0, 3]];
export const LITTLE_SONGS = [
  { title: "Hello, Sade!", description: "A musical hello for every little creator.", notes: [0, 2, 4, 4, 5, 4, 2, 0], lyrics: ["Hel-", "lo,", "Sa-", "de!", "Come", "sing", "with", "me!"] },
  { title: "Count with me", description: "Count to eight, one happy note at a time.", notes: [0, 1, 2, 3, 4, 5, 6, 7], lyrics: ["One", "two", "three", "four", "five", "six", "seven", "eight!"] },
  { title: "A little ABC", description: "Explore the first eight letters with a new tune.", notes: [4, 2, 0, 2, 3, 5, 4, 0], lyrics: ["A", "B", "C", "D", "E", "F", "G", "H!"] },
];
export function beatHits(grid: boolean[][], bpm: number, loops = 1): SongHit[] {
  const stepMs = 60000 / bpm / 2;
  const hits: SongHit[] = [];
  for (let loop = 0; loop < loops; loop++) for (let step = 0; step < 8; step++) {
    grid.forEach((row, i) => { if (row[step]) hits.push({ sound: 8 + i, time: (loop * 8 + step) * stepMs }); });
  }
  return hits;
}
