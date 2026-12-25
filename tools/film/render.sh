#!/bin/bash
# Render the film in one skin: tools/film/render.sh <skin id>
# Writes film-<id>.mp4 and poster-<id>.jpg to the repo root (winter writes intro.mp4 and poster.jpg). About two minutes.
set -e
SKIN=${1:?skin id}; export SKIN
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$HERE/../..; OUT=/tmp/film-$SKIN; mkdir -p "$OUT"
[ -d "$HERE/node_modules/@napi-rs/canvas" ] || (cd "$HERE" && npm i --no-save --no-package-lock @napi-rs/canvas >/dev/null 2>&1)
cd "$OUT"
[ -f /tmp/film-fx.wav ] || (python3 "$HERE/snd.py" >/dev/null && mv fx.wav /tmp/film-fx.wav)
node "$HERE/film.js" render a c d f h & P=$!; node "$HERE/film.js" render i b e g; wait $P
for k in a b c d e f g h i; do echo "file $k.mp4"; done > l.txt
if [ "$SKIN" = winter ]; then F=intro.mp4; J=poster.jpg; else F=film-$SKIN.mp4; J=poster-$SKIN.jpg; fi
ffmpeg -y -loglevel error -f concat -i l.txt -i /tmp/film-fx.wav -map 0:v -map 1:a -vf scale=1280:-2 -c:v libx264 -preset slow -crf 25 -tune animation -profile:v high -pix_fmt yuv420p -c:a aac -b:a 112k -shortest -movflags +faststart "$ROOT/$F"
ffmpeg -y -loglevel error -ss 8.5 -i "$ROOT/$F" -frames:v 1 -q:v 4 "$ROOT/$J"
ffmpeg -y -loglevel error -i "$ROOT/$F" -vf "fps=1/4.2,scale=480:-1,tile=4x3" -frames:v 1 "$OUT/sheet.jpg"
ls -l "$ROOT/$F"; echo "look at $OUT/sheet.jpg"
