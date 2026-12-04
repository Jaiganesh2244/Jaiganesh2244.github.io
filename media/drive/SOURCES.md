# Drive sound files

Every other Drive sound is synthesized live in `src/drive/audio.ts`. The night wolf howls and the background music are the only real recordings. The Dream Park music box waltz is not a recording: it is an original tune played live by `audio.ts` (`WALTZ`, `musicBoxNote`).

| File | Source | Author | Licence |
| --- | --- | --- | --- |
| `wolf-howl-a.m4a`, `wolf-howl-b.m4a` | Wikimedia Commons, "Wolf howls.ogg": https://commons.wikimedia.org/wiki/File:Wolf_howls.ogg (original source cited there: http://www.fws.gov/video/sound.htm) | U.S. Fish and Wildlife Service (employee, unnamed) | Public domain: a work of the U.S. federal government ({{PD-USGov-FWS}}). No attribution required. |

Downloaded 2026-11-28 (Ogg Vorbis, 28.3 s, stereo, 48 kHz). Processing: mixed to mono; two excerpts cut at natural dips in the chorus (a: 3.30–7.55 s, b: 19.55–25.10 s); 170 Hz high-pass and 7 kHz low-pass to drop rumble and hiss; 0.3 s raised-cosine fade in and 0.9 s fade out; peak-normalised to -1 dBFS; encoded as AAC in .m4a at 64 kbps mono with macOS `afconvert` (no MP3 encoder is installed; AAC plays in Safari, Chrome and Firefox). About 86 KB for both files.

In the game they play quietly through a distance low-pass, a random stereo position and the shared reverb (`src/drive/audio.ts`, `wolves()`).

## Music

| File | Source | Author | Licence |
| --- | --- | --- | --- |
| `music/gymnopedie-1.m4a` | Wikimedia Commons, "Gymnopedie No. 1..ogg": https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1..ogg | Erik Satie (composer, 1888, public domain); performance uploaded by Teknopazzo | CC0 1.0 (Creative Commons Zero, Public Domain Dedication). No attribution required. |

Downloaded 2026-12-03 (Ogg FLAC, 204.8 s). Processing: mixed to mono at 32 kHz; leading silence trimmed (from 0.17 s); peak-normalised to -1 dBFS; 2.5 s raised-cosine fade at the end plus 2.5 s of silence so the loop breathes before it restarts; encoded as AAC in .m4a at 48 kbps mono with macOS `afconvert`. About 1.2 MB. Fetched only once the drive starts (not on page load) and only while music and sound are on.

FreePD.com (the first choice) has closed. The only clearly public-domain carnival recordings found on Commons were a live street-organ recording with city noise and a 1900s phonograph cylinder, neither soft enough, so the park tune is synthesized instead.
