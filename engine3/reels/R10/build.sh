#!/bin/bash
# R10 "Two fresh starts", 21 s (as long as the bed). build.sh <clouds.mp4> <door.mp4> <sun.mp4> <music.mp3> <cards dir> <out.mp4>
# Clips: upscales of clouds 807db614 (e100c098), door 8320ca38 (148168b7), sunrise 062bae68 (02f7cdcc).
# Sound: the bed in snd/ as delivered, one straight encode, no filters.
set -e
M=$4; C=$5; O=$6
c(){ echo "-loop 1 -framerate 24 -t $2 -i $C/$1.png"; }
n="fps=24,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p"
t(){ echo "[$1:v]format=rgba,fade=t=in:st=$2:d=$4:alpha=1,fade=t=out:st=$3:d=0.35:alpha=1[$5]"; }
ffmpeg -v error -y -i "$1" -i "$2" -i "$3" $(c t4_ground 6) $(c t_end 5) $(c t1 22) $(c t2 22) $(c t3 22) $(c t4 22) -i "$M" -filter_complex "
[0:v]$n,trim=0:3.6,setpts=PTS-STARTPTS[a];[1:v]$n,trim=0:5,setpts=PTS-STARTPTS[b];[2:v]$n,trim=0:5,setpts=PTS-STARTPTS[d];[3:v]$n,trim=0:5.3[e];[4:v]$n,trim=0:4.6[f];
[a][b]xfade=duration=0.5:offset=3.1[x1];[x1][d]xfade=duration=0.6:offset=7.5[x2];[x2][e]xfade=duration=0.6:offset=11.9[x3];[x3][f]xfade=duration=0.6:offset=16.6[x4];
$(t 5 0 2.85 0.15 c1);$(t 6 3.5 7.2 0.45 c2);$(t 7 8.0 11.6 0.5 c3);$(t 8 12.3 16.4 0.45 c4);
[x4][c1]overlay[v1];[v1][c2]overlay[v2];[v2][c3]overlay[v3];[v3][c4]overlay,format=yuv420p[v]" -map "[v]" -map 9:a -t 21.03 -r 24 -c:v libx264 -preset fast -crf 19 -c:a aac -ar 48000 -b:a 256k -movflags +faststart "$O"
