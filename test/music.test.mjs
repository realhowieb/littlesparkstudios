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
