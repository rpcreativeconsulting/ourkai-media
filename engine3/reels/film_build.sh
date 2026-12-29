#!/bin/bash
# Renders and encodes a drawn Reel (R11 on). film_build.sh <R##/film.js> <src dir> <music.mp3> <out.mp4>
# The music goes in exactly as delivered: one straight AAC encode, no filters. The picture is as long as the film.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
mkdir -p "$W"/{a,b,c,d}
# accurate_rnd keeps the dark greys neutral, and a little film grain keeps dark skies from banding.
# Four parts side by side, then one encode.
P=(); i=0
for d in a b c d; do
  to=$(( (i + 1) * 130 )); [ $d = d ] && to=99999
  node "$HERE/film.js" "$1" "$2" "$W/$d" video $(( i * 130 )) $to & P+=($!); i=$((i + 1))
done
for p in "${P[@]}"; do wait $p; done
for d in b c d; do find "$W/$d" -name 'f*.jpg' -exec mv -t "$W/a" {} +; done
ffmpeg -v error -y -framerate 24 -i "$W/a/f%04d.jpg" -i "$3" -map 0:v -map 1:a -shortest \
  -vf "format=gbrp,noise=alls=4:allf=t,scale=out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:v libx264 -preset fast -crf 18 -c:a aac -ar 48000 -b:a 256k -movflags +faststart "$4"
