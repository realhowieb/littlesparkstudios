# Sade’s Music Playground

Route: `/music`. Linked from the homepage, main navigation, footer and sitemap.

## Activities
- Free play: eight-note rainbow piano plus kick/snare/hi-hat, 30-second/64-hit song recording and replay.
- Glowing keys: three original eight-note melodies, demonstration and self-paced guided practice.
- Build a beat: three-track/eight-step loop, editable during playback, 60–140 BPM, four-loop WAV export. Grid scrolls on small screens so each step stays large enough to tap.
- Musical colors: three color sequences, demonstration and self-paced matching.
- Sing with Sade: original Hello Sade, counting 1–8 and A–H melodies with synchronized lyric highlighting. Instrumental accompaniment, no recorded/synthesized singing vocals.
- Original rhythm games: copy a rhythm, count drumbeats and identify tempo.

Four synthesized instruments (piano, bells, xylophone and soft synth) share one audio engine with offline WAV export. Recorded events preserve instrument choices. Recording captures instrument events, never microphone input. Songs, sparks and beat grids stay in memory and clear on refresh; exported WAVs can be kept. Exports never upload audio. No new dependencies or accounts.

Sade's existing artwork and encouraging directions accompany activities. Spoken directions are an optional device speech-synthesis voice, labeled accordingly; no cloned Sade voice. Sound starts on a gesture, with volume/mute/stop controls. Pending notes and beat loops are canceled when changing activities or leaving the page. Commercial mobile buybar remains hidden on this route.

Verification: TypeScript, production build and 20 automated tests pass. Music tests cover rhythm tolerance, invalid sequences, aligned lyrics, playable notes, drum-step export timing and PCM WAV structure/clipping. Desktop Chrome rendered guided lesson completion and counting melody playback. Full device/audio export download checks still need an iPhone/Android pass; browser review was interrupted by user activity. Do not describe those checks as completed.
