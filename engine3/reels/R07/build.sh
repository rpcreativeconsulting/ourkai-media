# R07 Winter Solstice. Run from ${OURKAI_WORK}/reels/R07 after R07/cards.py.
# src/: s1_dunes.jpg (still, held: two motion tries went off-brand), v2_blade.mp4, v3_bowl.mp4 (1080p upscales).
# Cuts at 4, 8 and 12 s (60 BPM, one 4/4 bar per scene); end card 12 to 18 s.
# Beat 3 is reframed (scale 1.16, shifted up) so the type clears the bowl.
set -e
S=src; C=cards; T=18; M=${1:-../../../engine3/reels/R07/snd/R07_music_v3.mp3}
SC="setsar=1,fps=24,format=yuv420p"; UP="scale=1080:1920:flags=lanczos"
ffmpeg -v error -y \
 -loop 1 -framerate 24 -t 4.25 -i $S/s1_dunes.jpg -i $S/v2_blade.mp4 -i $S/v3_bowl.mp4 -loop 1 -framerate 24 -t 6.45 -i $C/end.png \
 -loop 1 -framerate 24 -t $T -i $C/o1.png -loop 1 -framerate 24 -t $T -i $C/o2.png -loop 1 -framerate 24 -t $T -i $C/o3.png \
 -filter_complex "
 [0:v]$UP,$SC[a];
 [1:v]trim=0:4.5,setpts=PTS-STARTPTS,$UP,$SC[b];
 [2:v]trim=0:4.5,setpts=PTS-STARTPTS,scale=1253:2227:flags=lanczos,crop=1080:1920:86:245,$SC[c];
 [3:v]$UP,$SC[e];
 [a][b]xfade=transition=fade:duration=0.5:offset=3.75[ab];
 [ab][c]xfade=transition=fade:duration=0.5:offset=7.75[abc];
 [abc][e]xfade=transition=fade:duration=0.7:offset=11.55[base];
 [4:v]format=rgba,fade=t=in:st=0.3:d=0.7:alpha=1,fade=t=out:st=3.45:d=0.45:alpha=1[t1];
 [5:v]format=rgba,fade=t=in:st=4.3:d=0.6:alpha=1,fade=t=out:st=7.45:d=0.45:alpha=1[t2];
 [6:v]format=rgba,fade=t=in:st=8.3:d=0.6:alpha=1,fade=t=out:st=11.2:d=0.45:alpha=1[t3];
 [base][t1]overlay=enable='between(t,0,4)'[v1];[v1][t2]overlay=enable='between(t,4,8)'[v2];[v2][t3]overlay=enable='between(t,8,11.8)'[v]" \
 -map "[v]" -an -t $T -r 24 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart R07_picture_silent.mp4
# Sound: the music as delivered, one straight encode, no filters. The picture ends at 18 s (see sound.md).
ffmpeg -v error -y -i R07_picture_silent.mp4 -i $M -map 0:v -map 1:a -c:v copy -c:a aac -ar 48000 -b:a 256k -t $T -movflags +faststart R07_winter-solstice.mp4
