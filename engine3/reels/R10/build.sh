#!/bin/bash
# R10 "Two fresh starts", 16 s. build.sh <clouds.mp4> <door.mp4> <sun.mp4> <music.mp3> <cards dir> <out.mp4>
# Clips are 720p drafts already in Runway: clouds 807db614, door 8320ca38, sunrise 062bae68. Upscale before the final.
# DEMO SOUND: 16 s of the unused bed 96a30cc4, faded. The final needs its own new bed.
set -e
M=$4; C=$5; O=$6
c(){ echo "-loop 1 -framerate 24 -t $2 -i $C/$1.png"; }
n="fps=24,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p"
t(){ echo "[$1:v]format=rgba,fade=t=in:st=$2:d=$4:alpha=1,fade=t=out:st=$3:d=0.35:alpha=1[$5]"; }
ffmpeg -v error -y -i "$1" -i "$2" -i "$3" $(c t4_ground 4) $(c t_end 4) $(c t1 16) $(c t2 16) $(c t3 16) $(c t4 16) -i "$M" -filter_complex "
[0:v]$n,trim=0:3.6,setpts=PTS-STARTPTS[a];[1:v]$n,trim=0:4.2,setpts=PTS-STARTPTS[b];[2:v]$n,trim=0:4.4,setpts=PTS-STARTPTS[d];[3:v]$n,trim=0:3.4[e];[4:v]$n,trim=0:2.8[f];
[a][b]xfade=duration=0.5:offset=3.1[x1];[x1][d]xfade=duration=0.6:offset=6.7[x2];[x2][e]xfade=duration=0.6:offset=10.5[x3];[x3][f]xfade=duration=0.6:offset=13.3[x4];
$(t 5 0 2.85 0.15 c1);$(t 6 3.5 6.4 0.45 c2);$(t 7 7.2 10.2 0.5 c3);$(t 8 10.9 13.1 0.45 c4);
[x4][c1]overlay[v1];[v1][c2]overlay[v2];[v2][c3]overlay[v3];[v3][c4]overlay,format=yuv420p[v];
[9:a]atrim=0:16,afade=t=out:st=13.4:d=2.6[au]" -map "[v]" -map "[au]" -t 16 -r 24 -c:v libx264 -preset fast -crf 19 -c:a aac -ar 48000 -b:a 192k -movflags +faststart "$O"
