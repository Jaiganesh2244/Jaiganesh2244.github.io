# Drive sound files

Every other Drive sound is synthesized live in `src/drive/audio.ts`. The night wolf howls are the one real recording.

| File | Source | Author | Licence |
| --- | --- | --- | --- |
| `wolf-howl-a.m4a`, `wolf-howl-b.m4a` | Wikimedia Commons, "Wolf howls.ogg": https://commons.wikimedia.org/wiki/File:Wolf_howls.ogg (original source cited there: http://www.fws.gov/video/sound.htm) | U.S. Fish and Wildlife Service (employee, unnamed) | Public domain: a work of the U.S. federal government ({{PD-USGov-FWS}}). No attribution required. |

Downloaded 2026-11-28 (Ogg Vorbis, 28.3 s, stereo, 48 kHz). Processing: mixed to mono; two excerpts cut at natural dips in the chorus (a: 3.30–7.55 s, b: 19.55–25.10 s); 170 Hz high-pass and 7 kHz low-pass to drop rumble and hiss; 0.3 s raised-cosine fade in and 0.9 s fade out; peak-normalised to -1 dBFS; encoded as AAC in .m4a at 64 kbps mono with macOS `afconvert` (no MP3 encoder is installed; AAC plays in Safari, Chrome and Firefox). About 86 KB for both files.

In the game they play quietly through a distance low-pass, a random stereo position and the shared reverb (`src/drive/audio.ts`, `wolves()`).
