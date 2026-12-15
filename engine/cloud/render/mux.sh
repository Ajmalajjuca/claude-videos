#!/bin/sh
# sh mux.sh <video.mp4> <mix.wav> <out.mp4> <fps> <offset>: picture + mix -> final MP4 (AAC 192k), loudness to -14 LUFS
set -e
ffmpeg -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$3"
ffmpeg -hide_banner -i "$3" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | sed 's/^ */loudness /'
