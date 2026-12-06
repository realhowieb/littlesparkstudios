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
export type SongHit = { sound: number; time: number };
