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

## Stage, band and duet update

Sade's stage reuses the existing character illustration. CSS sway and instrument bops respond to notes and band playback; the Pause dancing toggle and reduced-motion preference disable animation.

Free play offers Gentle pop, March along and Sleepy lullaby backing rhythms. They can be stopped or changed, stop on activity changes, and stop automatically after one minute. Start recording before selecting a band to capture its drum events alongside played notes; exports then include both.

Finish My Song offers three four-note starters. After the introduction, children invent up to 16 notes or 12 seconds starting with their first note. Replay and WAV export combine Sade's introduction with the recorded ending, retaining selected instruments and relative timing. Endings remain in memory only.

Verification for this update: production build, typecheck and all 22 tests passed. Chrome review completed a duet, confirmed its WAV download (423 KB, Done), and started/stopped Gentle pop accompaniment. Mobile hardware checks remain outstanding.

## Stage interaction fix

The stage drum and piano were decorative spans, and per-note animation lasted only 180ms against a 700ms dance cycle. They are now labeled native buttons connected to the audio engine. The stage piano cycles C/E/G/high C; free-play stage taps are included in an active recording. A separate beat counter keeps animation visible for 1.4 seconds after each successful sound, including repeated notes. Let's dance now starts independent movement; Pause dancing stops it. Reduced-motion preference remains respected with a visible explanation.

Verification: Chrome stage taps produced audio; Let's dance changed to Pause dancing and the character visibly tilted; pause restored the idle control. Typecheck, production build and all 22 tests passed.
