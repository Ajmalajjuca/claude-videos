# Cloud stand-ins (for sessions without the Lemo-Opuscar render core)

Written in a Claude Code cloud session (2026-12-15) so `engine/pe` works without `~/lemo-opuscar`:

- `render/`: page.mjs, still.mjs, events.mjs, video.mjs, mux.sh with the same interface as `core/render`
  (Playwright Chromium + ffmpeg; frames from `window.render(t)`, N parallel slices, loudnorm to −14 LUFS).
- `scribe2words.py`: ElevenLabs Scribe word timings → `audio/words.json` + `lines.json` (audio tags dropped).
- `unsplash_get.py`: save an Unsplash photo as `dl/<name>/full.png` + its credit in `dl/credits.json`.

Setup in a fresh container:
```sh
mkdir -p ~/lemo-opuscar/core ~/lemo-opuscar/.venv/bin ~/models
cp -r engine/cloud/render ~/lemo-opuscar/core/render && ln -sf "$(command -v python3)" ~/lemo-opuscar/.venv/bin/python
pip install scipy soundfile onnxruntime pillow numpy
for m in isnet-general-use u2net_human_seg; do curl -sfL -o ~/models/$m.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/$m.onnx; done
```
