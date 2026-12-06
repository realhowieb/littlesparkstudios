import test from 'node:test';
import assert from 'node:assert/strict';
import { NOTES, ECHO_PATTERNS, matchesRhythm } from '../lib/music.ts';
test('rhythm scoring ignores start delay and accepts young learners timing variation', () => {
  assert.equal(matchesRhythm([0, 600, 900, 1500], [5200, 5700, 6100, 6800]), true);
});
test('rhythm scoring rejects missing beats, extra beats and a different rhythm', () => {
  assert.equal(matchesRhythm([0, 600, 1200], [0, 600]), false);
  assert.equal(matchesRhythm([0, 600, 1200], [0, 600, 1200, 1800]), false);
  assert.equal(matchesRhythm([0, 600, 1200], [0, 100, 200]), false);
});
test('all three echo patterns are playable with an ascending octave of piano notes', () => {
  assert.equal(ECHO_PATTERNS.length, 3);
  for (const pattern of ECHO_PATTERNS) {
    assert.equal(pattern[0], 0);
    assert.equal(matchesRhythm(pattern, pattern), true);
  }
  assert.equal(NOTES.length, 8);
  assert.ok(NOTES.every((note, i) => i === 0 || note.frequency > NOTES[i - 1].frequency));
});

import { beatHits, LITTLE_SONGS, COLOR_PATTERNS } from '../lib/music.ts';
import { encodeWav } from '../lib/music-audio.ts';
test('beat export preserves simultaneous instruments and loop length at selected tempo', () => {
  const grid = [[true,false,false,false,true,false,false,false], [true,false,false,false,false,false,false,false], [false,false,false,false,false,false,false,true]];
  const hits = beatHits(grid, 120, 2);
  assert.deepEqual(hits.slice(0,2), [{sound:8,time:0},{sound:9,time:0}]);
  assert.equal(hits.length, 8);
  assert.deepEqual(hits.at(-1), {sound:10,time:3750});
  assert.equal(beatHits(grid.map(r => r.map(() => false)), 100).length, 0);
});
test('original guided songs and color patterns use existing keys and aligned lyric steps', () => {
  for (const song of LITTLE_SONGS) {
    assert.equal(song.notes.length, song.lyrics.length);
    assert.ok(song.notes.every(n => n >= 0 && n < NOTES.length));
  }
  assert.ok(COLOR_PATTERNS.every(pattern => pattern.every(n => n >= 0 && n < NOTES.length)));
});
test('download encoder creates mono 16-bit PCM WAV with clipped, correctly signed samples', () => {
  const bytes = encodeWav(new Float32Array([-2,-0.5,0,0.5,2]), 44100);
  const view = new DataView(bytes);
  assert.equal(new TextDecoder().decode(bytes.slice(0,4)), 'RIFF');
  assert.equal(new TextDecoder().decode(bytes.slice(8,12)), 'WAVE');
  assert.equal(view.getUint32(24,true),44100);
  assert.equal(view.getUint16(22,true),1);
  assert.equal(view.getUint16(34,true),16);
  assert.equal(view.getUint32(40,true),10);
  assert.equal(view.getInt16(44,true),-32768);
  assert.equal(view.getInt16(48,true),0);
  assert.equal(view.getInt16(52,true),32767);
});

import { completeSong, SONG_STARTERS, BAND_STYLES } from '../lib/music.ts';
test('duet keeps the starter and shifts a timed ending after it without changing instruments', () => {
 const song=completeSong([0,2,4,2],[{sound:5,time:1234,instrument:'bells'},{sound:7,time:1700,instrument:'synth'}],'piano');
 assert.deepEqual(song.slice(0,4).map(h=>h.time),[0,600,1200,1800]);
 assert.deepEqual(song.slice(4),[{sound:5,time:2900,instrument:'bells'},{sound:7,time:3366,instrument:'synth'}]);
 assert.equal(completeSong([0,2],[],'xylophone').length,2);
});
test('all starters are four valid notes and backing styles provide different playable eight-step rhythms', () => {
 assert.equal(SONG_STARTERS.length,3);
 assert.ok(SONG_STARTERS.every(s=>s.notes.length===4 && s.notes.every(n=>n>=0 && n<8)));
 assert.equal(BAND_STYLES.length,3);
 for (const band of BAND_STYLES) {
  assert.ok(band.bpm>=60 && band.bpm<=140);
  assert.ok(band.grid.length===3 && band.grid.every(row=>row.length===8));
  assert.ok(beatHits(band.grid,band.bpm).length>0);
 }
});

import { melodyHits, melodyLength } from '../lib/music.ts';
test('preloaded classics have aligned lyrics and rhythms, held notes and valid single-octave keys',()=>{
 const classics=LITTLE_SONGS.filter(s=>s.traditional);assert.equal(classics.length,3);
 for(const song of classics){assert.equal(song.notes.length,song.lyrics.length);assert.equal(song.beats.length,song.notes.length);assert.ok(song.beats.every(b=>b>0));assert.ok(song.notes.every(n=>n>=0&&n<8));const hits=melodyHits(song,'bells');assert.ok(hits.every((h,i)=>!i||h.time>hits[i-1].time));assert.ok(melodyLength(song)>hits.at(-1).time);}
 const twinkle=classics.find(s=>s.title.startsWith('Twinkle'));const hits=melodyHits(twinkle,'piano');assert.equal(hits[7].time-hits[6].time,twinkle.beatMs*2);
});
