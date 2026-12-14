# R08 Birth hour, four beats (v2, Dec 13). Run from ${OURKAI_WORK}/reels/R08 after R08/cards.py.
# src/: v1_sundial.mp4, v2_vessels.mp4, v3_sapling.mp4, v4_cups.mp4 (1080p upscales).
# Cuts at 4, 8, 12 and 16 s (60 BPM, one 4/4 bar per scene); end card 16 to 20 s.
set -e
S=src; C=cards; T=20; M=${1:-../../../engine3/reels/R08/snd/R08_music_v4.mp3}
SC="setsar=1,fps=24,format=yuv420p"; UP="scale=1080:1920:flags=lanczos"
ffmpeg -v error -y -i $S/v1_sundial.mp4 -i $S/v2_vessels.mp4 -i $S/v3_sapling.mp4 -i $S/v4_cups.mp4 -loop 1 -framerate 24 -t 4.45 -i $C/end.png \
 -loop 1 -framerate 24 -t $T -i $C/o1.png -loop 1 -framerate 24 -t $T -i $C/o2.png -loop 1 -framerate 24 -t $T -i $C/o3.png -loop 1 -framerate 24 -t $T -i $C/o4.png \
 -filter_complex "
 [0:v]trim=0:4.25,setpts=PTS-STARTPTS,$UP,$SC[a];
 [1:v]trim=0:4.5,setpts=PTS-STARTPTS,$UP,$SC[b];
 [2:v]trim=0:4.5,setpts=PTS-STARTPTS,$UP,$SC[c];
 [3:v]trim=0:4.5,setpts=PTS-STARTPTS,$UP,$SC[d];
 [4:v]$UP,$SC[e];
 [a][b]xfade=transition=fade:duration=0.5:offset=3.75[ab];
 [ab][c]xfade=transition=fade:duration=0.5:offset=7.75[abc];
 [abc][d]xfade=transition=fade:duration=0.5:offset=11.75[abcd];
 [abcd][e]xfade=transition=fade:duration=0.7:offset=15.55[base];
 [5:v]format=rgba,fade=t=in:st=0.3:d=0.7:alpha=1,fade=t=out:st=3.45:d=0.45:alpha=1[t1];
 [6:v]format=rgba,fade=t=in:st=4.3:d=0.6:alpha=1,fade=t=out:st=7.45:d=0.45:alpha=1[t2];
 [7:v]format=rgba,fade=t=in:st=8.3:d=0.6:alpha=1,fade=t=out:st=11.45:d=0.45:alpha=1[t3];
 [8:v]format=rgba,fade=t=in:st=12.3:d=0.6:alpha=1,fade=t=out:st=15.2:d=0.45:alpha=1[t4];
 [base][t1]overlay=enable='between(t,0,4)'[v1];[v1][t2]overlay=enable='between(t,4,8)'[v2];[v2][t3]overlay=enable='between(t,8,12)'[v3];[v3][t4]overlay=enable='between(t,12,15.8)'[v]" \
 -map "[v]" -an -t $T -r 24 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart R08_picture_silent.mp4
# Sound: the music as delivered, one straight encode, no filters.
ffmpeg -v error -y -i R08_picture_silent.mp4 -i $M -map 0:v -map 1:a -c:v copy -c:a aac -ar 48000 -b:a 256k -t $T -movflags +faststart R08_birth-hour.mp4
