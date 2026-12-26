#!/bin/bash
# Five Elements, 12 s re-cut (PP-19). build.sh <film.mp4> <music.mp3> <cards dir> <out.mp4>
# Film: Runway a59d367e (4K upscale of d90e6781), played at 1.05x: 9.57 s. Then one closing card to 12 s.
# DEMO SOUND: first 12 s of the original film's bed f8b3e86e, faded. The final needs its own new 12 s bed.
set -e
F=$1; M=$2; C=$3; O=$4
c(){ echo "-loop 1 -framerate 24 -t 12 -i $C/$1.png"; }
t(){ echo "[$1:v]format=rgba,fade=t=in:st=$2:d=$4:alpha=1,fade=t=out:st=$3:d=0.25:alpha=1[$5]"; }
ffmpeg -v error -y -i "$F" $(c f1) $(c f2) $(c f3) $(c f4) $(c f5) $(c f_ground) $(c f_say) $(c f_logo) -i "$M" -filter_complex "
[0:v]setpts=PTS/1.05,fps=24,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,tpad=stop_mode=clone:stop_duration=3,trim=0:12,eq=eval=frame:gamma='1-0.28*min(clip((t-3.3)/0.8,0,1),clip((5.9-t)/0.8,0,1))'[v0];
$(t 1 0 1.95 0.1 a1);$(t 2 2.4 4.35 0.3 a2);$(t 3 4.85 6.2 0.25 a3);$(t 4 6.55 8.0 0.3 a4);$(t 5 8.2 9.4 0.25 a5);
[6:v]format=rgba,fade=t=in:st=9.35:d=0.35:alpha=1[a6];[7:v]format=rgba,fade=t=in:st=9.55:d=0.3:alpha=1[a7];[8:v]format=rgba,fade=t=in:st=10.2:d=0.5:alpha=1[a8];
[v0][a1]overlay[v1];[v1][a2]overlay[v2];[v2][a3]overlay[v3];[v3][a4]overlay[v4];[v4][a5]overlay[v5];[v5][a6]overlay[v6];[v6][a7]overlay[v7];[v7][a8]overlay,format=yuv420p[v];
[9:a]atrim=0:12,afade=t=out:st=10.2:d=1.8[a]" -map "[v]" -map "[a]" -t 12 -r 24 -c:v libx264 -preset fast -crf 19 -c:a aac -ar 48000 -b:a 192k -movflags +faststart "$O"
