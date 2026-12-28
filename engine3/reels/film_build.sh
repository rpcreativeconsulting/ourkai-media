#!/bin/bash
# Renders and encodes a drawn Reel (R11 on). film_build.sh <R##/film.js> <src dir> <music.mp3> <out.mp4>
# The music goes in exactly as delivered: one straight AAC encode, no filters. The picture is as long as the film.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
mkdir -p "$W/a" "$W/b"
# accurate_rnd keeps the dark greys neutral, and a little film grain keeps dark skies from banding.
# Two halves side by side, then one encode.
node "$HERE/film.js" "$1" "$2" "$W/a" video 0 156 & P=$!
node "$HERE/film.js" "$1" "$2" "$W/b" video 156 99999
wait $P
mv "$W"/b/f*.jpg "$W/a/"
ffmpeg -v error -y -framerate 24 -i "$W/a/f%04d.jpg" -i "$3" -map 0:v -map 1:a -shortest \
  -vf "format=gbrp,noise=alls=4:allf=t,scale=out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:v libx264 -preset fast -crf 18 -c:a aac -ar 48000 -b:a 256k -movflags +faststart "$4"
