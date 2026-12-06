# Sade’s Music Playground

Route: `/music`. Linked from the homepage, main navigation, footer and sitemap.

First version includes an eight-note C-major piano, synthesized kick/snare/hi-hat,
30-second/64-hit in-memory song recording and replay, volume/mute/stop, and three
rhythm games: copy the beat, count 2–5 beats, and identify fast/slow tempo.
Recording captures instrument events, never the microphone. No audio leaves the
browser. Songs and spark counts clear on refresh. No new accounts, APIs or dependencies.
Pointer and native keyboard button activation are supported. The mobile purchase
bar is hidden on this route to keep the instrument area unobstructed.

Verification: TypeScript, production build and 17 tests pass, including three music
tests covering rhythm tolerance, incorrect sequences and note/pattern validity.
Desktop Chrome loaded the route and reported audio playing after piano interaction.
Full recorder/game interaction and mobile visual review still need completion:
the native browser inspection service timed out during the review.

Manual acceptance checks:
- On iPhone/iPad Safari and Android Chrome, tap each piano key and drum pad.
- Record several notes and drums, stop, replay, clear, and make a new song.
- Test mute/volume during playback and stop halfway through a song.
- Complete each game; retry and switch games while examples are playing.
- Check keyboard Enter/Space and a 390px-wide viewport.
- Confirm leaving the page cancels playback and refresh clears the song.

This implementation is a local review build; it has not been deployed.
