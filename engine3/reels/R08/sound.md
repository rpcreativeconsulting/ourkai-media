# R08 "Do you know what time you were born?" Birth hour: picture and sound

Proposed for Wed Dec 16, 2026, 9:00 AM PT. 20.0 s (v2, four beats). Built Dec 13, 2026. In Vista as a draft; not scheduled until Ryan says yes.

Rules: engine3/reels/SOUND_RULES.md: music by default, made for this Reel, never reused, used as delivered.

Picture: picture/R08_picture_silent.mp4, built by R08/build.sh from R08/cards.py. Wide to close:
- 0 to 4 s, a sundial's shadow on bare stone at first light. "Do you know what time you were born?"
- 4 to 8 s, four clay vessels on a stone ledge, the light moving across them. "The hour is the inner part of your life. How you think. How you see the world."
- 8 to 12 s, steam rising from two stoneware cups. "How you invest. You and your children. All read from the hour you were born."
- 12 to 16 s, end card: the lockup on near-black with ourkai.io under it (no ask).

Copy rewritten Dec 13 (Ryan): say what the hour pillar reads in a life (inner life, how you think and see the world, how you invest, your children), not that it is a quarter of the chart. Source: Ryan's teaching of the hour pillar; picture and music unchanged.

Image prompts use the six-part formula (lessons 75 to 77). All three motion clips passed on the first try.

| Asset | Runway task |
|---|---|
| Still, sundial | 66a097f5-4940-4087-821e-39ccd19d9c4f |
| Still, four vessels | 06b4a5b9-8be7-4cce-b5ad-071900baad7a |
| Still, two cups | e3742e4a-2039-4d27-8549-96c8b5f5bba8 |
| Motion, sundial shadow (720p draft) | ead4cbf2-6f8b-4384-8b0a-87a894f64a4a |
| Motion, light across vessels (720p draft) | 71837420-b6f7-4958-a3cc-a801ade5ab08 |
| Motion, steam (720p draft) | b571ae20-fc9f-4dd0-aef6-2b5a0a46c94a |
| Upscale to 1080p, sundial | 4d41f42f-ce13-414b-81f4-c30aecc2b434 |
| Upscale to 1080p, vessels | 07cbdab4-d653-4c6f-8792-4d7461ed0db6 |
| Upscale to 1080p, cups | 3710cd1d-2db7-475a-bb09-ba2d98a22a88 |

| File | Runway task | Checks |
|---|---|---|
| snd/R08_music_v1.mp3 | 7f990ba3-73a7-4e41-85a4-b2acc353d27f | Lo-fi soul, 60 BPM asked, one 4/4 bar per scene: felt piano, nylon guitar, round bass, brushed snare, finger snaps. Instruments only. 16.04 s. -15.6 LUFS, peak -1.4 dBFS. Level is flat (about -14 dB mean) from 0 to 13 s, so the three-step build asked for may not be there; last note at 15 s, about -39 dB by 16 s. Used as delivered. Measured only; not listened to by the session. Ryan to listen before it is scheduled. |

## v2, four beats (Dec 13, Ryan asked for the director's call)

Why: the three-beat rewrite crowded investing and children into one beat, the cups no longer matched their line, and the hook ("Do you know what time you were born?") was never answered on screen. v2 gives each idea its own beat and closes on the answer.

- 0 to 4 s, sundial. "Do you know what time you were born?" (kicker: BaZi · The hour pillar)
- 4 to 8 s, four vessels. "Your birth hour holds your inner life. How you think. How you see the world."
- 8 to 12 s, a sapling in front of an old oak (new shot). "What you plant for later. How you invest. Your bond with your children."
- 12 to 16 s, two cups. "Don't know your hour? Ask someone who was there."
- 16 to 20 s, end card: lockup with ourkai.io.

| Asset | Runway task |
|---|---|
| Still, sapling before an old oak | 680fe817-3301-4cf5-aa9e-ea39a42a24ed |
| Motion, sapling leaves stirring (720p draft) | 9f7ac261-8059-428b-8c78-de2906a3516d |

| File | Runway task | Checks |
|---|---|---|
| snd/R08_music_v2.mp3 | e2ae4dda-d1c2-4876-b9a1-c6d31a73225f | Lo-fi soul, 60 BPM asked, one bar per beat: felt piano alone, bass enters, brushed snare and shaker, jazz guitar melody, then one final piano chord. Instruments only. 20.04 s. -19.0 LUFS (about 1 dB under the -18 to -13 range; R05 shipped at -19.8). It builds as asked: about -18.8 dB at 0 s, -17.0 at 4 s, -16.9 at 8 s, -13.0 at 12 s (fullest), then -19.7 at 16 s, -38.5 at 18 s, -67.7 at 19.5 s. Used as delivered. Measured only; not listened to by the session. Replaces v1 (v1 had a flat level and no build). |

## Music v4 (Dec 13): faster, per Ryan ("is the music too slow?")

v2 measured 60 BPM with about one note a second for the first 8 s: the hook beat was the emptiest part. Ryan asked if it was too slow and left the call to Claude: yes. New brief: 90 BPM, groove from the first second, no slow intro; 4 s per beat is exactly six beats at 90 BPM, so the cuts stay in time.

| File | Runway task | Checks |
|---|---|---|
| snd/R08_music_v3.mp3 (not used) | 96a30cc4-5d4c-4cf9-9734-ea2bc4aa3a8e | 89 BPM, dense from 0 s, -16.3 LUFS, but delivered 29.0 s and still playing at full level at 20 s (about -16 dB); fades out 24 to 28 s. Cutting at 20 s would chop the music, so regenerated (try 1 of 2 on this bed). |
| snd/R08_music_v4.mp3 | a2eda24f-1da4-4c8d-a672-b77804642a04 | Lo-fi soul, 89 BPM measured: felt piano motif, bass, brushed kick and snare, shaker, jazz guitar answer. Instruments only. 20.04 s. -16.4 LUFS. About 5.5 note onsets a second from 0 s (v2 had 1.0). Full groove 0 to 16 s, then the final chord: -20 dB at 16 s, -38 dB at 18 s, -75 dB at 19.5 s. Used as delivered. Measured only; not listened to by the session. |
