#!/bin/sh
# Build one film version: audit, sound events, mix, picture, final MP4 -> <film>/videos/<name>.mp4
#   engine/pe build <film>/<version>     (or, from the version folder: sh ../../../engine/tools/build.sh <name>)
# Renders are queued through a lock (memory on this machine is tight): never two at once. 3 workers is the safe number.
set -e
NAME=${1:?output name}
LIB=${LIB:-$HOME/lemo-opuscar}
TOOLS=$(cd "$(dirname "$0")" && pwd)
HERE=$(pwd)
[ -f "$HERE/../audio/vo48.wav" ] || ffmpeg -v error -y -i "$HERE/../audio/vo.mp3" -ar 48000 -ac 1 -c:a pcm_s16le "$HERE/../audio/vo48.wav"
mkdir -p "$HERE/out" "$HERE/../videos"
cd "$LIB"
node "$TOOLS/audit.mjs" "$HERE"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
flock /tmp/board-variants-render.lock node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-3} --size 1080x1920 --out "$HERE/out/video.mp4"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/../videos/$NAME.mp4" 30 0
rm -f "$HERE/out/video.mp4"
echo "done: $HERE/../videos/$NAME.mp4"
