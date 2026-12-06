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
export const LITTLE_SONGS: Melody[] = [
  { title: "Hello, Sade!", description: "A musical hello for every little creator.", notes: [0, 2, 4, 4, 5, 4, 2, 0], lyrics: ["Hel-", "lo,", "Sa-", "de!", "Come", "sing", "with", "me!"] },
  { title: "Count with me", description: "Count to eight, one happy note at a time.", notes: [0, 1, 2, 3, 4, 5, 6, 7], lyrics: ["One", "two", "three", "four", "five", "six", "seven", "eight!"] },
  { title: "A little ABC", description: "Explore the first eight letters with a new tune.", notes: [4, 2, 0, 2, 3, 5, 4, 0], lyrics: ["A", "B", "C", "D", "E", "F", "G", "H!"] },
  {title:"Twinkle, Twinkle, Little Star",description:"A familiar starry tune, one glowing key at a time.",traditional:true,beatMs:430,
   notes:[0,0,4,4,5,5,4,3,3,2,2,1,1,0,4,4,3,3,2,2,1,4,4,3,3,2,2,1,0,0,4,4,5,5,4,3,3,2,2,1,1,0],
   lyrics:["Twin-","kle,","twin-","kle,","lit-","tle","star,","How","I","won-","der","what","you","are!","Up","a-","bove","the","world","so","high,","Like","a","dia-","mond","in","the","sky.","Twin-","kle,","twin-","kle,","lit-","tle","star,","How","I","won-","der","what","you","are!"],
   beats:[1,1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1,1,2,1,1,1,1,1,1,2]},
  {title:"Mary Had a Little Lamb",description:"Play the little lamb’s familiar melody.",traditional:true,beatMs:450,
   notes:[2,1,0,1,2,2,2,1,1,1,2,4,4,2,1,0,1,2,2,2,2,1,1,2,1,0],
   lyrics:["Ma-","ry","had","a","lit-","tle","lamb,","Lit-","tle","lamb,","lit-","tle","lamb.","Ma-","ry","had","a","lit-","tle","lamb,","Its","fleece","was","white","as","snow."],
   beats:[1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,2]},
  {title:"Row, Row, Row Your Boat",description:"A gentle rowing melody to sing together.",traditional:true,beatMs:430,
   notes:[0,0,0,1,2,2,1,2,3,4,7,7,7,4,4,4,2,2,2,0,0,0,4,3,2,1,0],
   lyrics:["Row,","row,","row","your","boat,","Gent-","ly","down","the","stream.","Mer-","ri-","ly,","mer-","ri-","ly,","mer-","ri-","ly,","mer-","ri-","ly,","Life","is","but","a","dream."],
   beats:[1.5,1.5,1,0.5,1.5,1,0.5,1,0.5,3,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,1.5,1.5,1,0.5,1.5]},
];
export function beatHits(grid: readonly (readonly boolean[])[], bpm: number, loops = 1): SongHit[] {
  const stepMs = 60000 / bpm / 2;
  const hits: SongHit[] = [];
  for (let loop = 0; loop < loops; loop++) for (let step = 0; step < 8; step++) {
    grid.forEach((row, i) => { if (row[step]) hits.push({ sound: 8 + i, time: (loop * 8 + step) * stepMs }); });
  }
  return hits;
}

export const BAND_STYLES = [
  { id: "pop", label: "Gentle pop", bpm: 100, grid: [[true,false,false,false,true,false,false,false],[false,false,true,false,false,false,true,false],[true,false,true,false,true,false,true,false]] },
  { id: "march", label: "March along", bpm: 112, grid: [[true,false,false,false,true,false,false,false],[false,false,true,false,false,false,true,false],[false,true,false,true,false,true,false,true]] },
  { id: "lullaby", label: "Sleepy lullaby", bpm: 65, grid: [[true,false,false,false,false,false,true,false],[false,false,false,false,false,false,false,false],[false,false,true,false,true,false,false,false]] },
] as const;
export const SONG_STARTERS = [
  { title: "A sunny hello", notes: [0, 2, 4, 2] },
  { title: "Bunny’s little hop", notes: [4, 4, 2, 3] },
  { title: "A rainbow wish", notes: [0, 3, 5, 4] },
];
export function completeSong(prefix: number[], ending: SongHit[], instrument: Instrument): SongHit[] {
  const intro = prefix.map((sound, i) => ({ sound, time: i * 600, instrument }));
  if (!ending.length) return intro;
  const offset = ending[0].time;
  return [...intro, ...ending.map(hit => ({ ...hit, time: prefix.length * 600 + 500 + hit.time - offset }))];
}

export type Melody = { title:string; description:string; notes:number[]; lyrics:string[]; beats?:number[]; beatMs?:number; traditional?:boolean };
export function melodyHits(song:Melody,instrument:Instrument):SongHit[] {
 let time=0;
 return song.notes.map((sound,i)=>{const hit={sound,time,instrument};time+=(song.beats?.[i]??1)*(song.beatMs??650);return hit;});
}
export function melodyLength(song:Melody) {return song.notes.reduce((total,_,i)=>total+(song.beats?.[i]??1)*(song.beatMs??650),0);}
