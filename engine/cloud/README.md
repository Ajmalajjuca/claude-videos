# Rendering in a cloud session (no local machine)

Use the real render core, **Lemo-Opuscar** (public: https://github.com/lemomo-ai/lemo-opuscar), at the same commit as
the local machine (2026-12-15: `439b98a`), so cloud renders match local ones frame for frame and in loudness.

```sh
git clone --filter=blob:none https://github.com/lemomo-ai/lemo-opuscar.git ~/lemo-opuscar && git -C ~/lemo-opuscar checkout 439b98a
(cd ~/lemo-opuscar && npm install && python3 -m venv --system-site-packages .venv && .venv/bin/python -m pip install -r requirements.txt onnxruntime)
# ffmpeg 7+ is required (mux.sh); Ubuntu's 6.1 is too old: use a static build
mkdir -p ~/ffmpeg7 && curl -sfL https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz | tar xJ -C ~/ffmpeg7
export PATH=$(ls -d ~/ffmpeg7/*/bin):$PATH
export PLAYWRIGHT_CHROME=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell   # match playwright-core
mkdir -p ~/models && for m in isnet-general-use u2net_human_seg; do curl -sfL -o ~/models/$m.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/$m.onnx; done
```
Then `engine/pe build <film>/<version>` as usual.

Helpers kept here:
- `scribe2words.py`: ElevenLabs Scribe word timings → `audio/words.json` + `lines.json` (audio tags dropped), when whisper's model hosts are blocked.
- `unsplash_get.py`: save an Unsplash photo as `dl/<name>/full.png` + its credit in `dl/credits.json` (when Wikimedia/Openverse rate-limit the cloud IP).
- `render/`: an older Playwright stand-in for the core; only for when Lemo-Opuscar can't be installed (output differs from local).
