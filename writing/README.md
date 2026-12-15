# writing/: topic + script, the first step of every video

- `SCRIPT-PROMPT.md`: the Paisa Story topic + script engine (your prompt, kept exactly as written). Claude follows it
  through the `paisa-script` skill; you can also paste it into any Claude chat with web search on.
- `topics-used.md`: every topic already made, so new topic cards never repeat one.

Flow: ask "naya topic dhundo" (or "tum chuno, 60 sec") → 8 topic cards → pick one + duration → full script package,
saved to `films/<slug>/script.md`, `script.txt` (voiceover only) and `FACTS.md` → record it in ElevenLabs as
`films/<slug>/audio/vo.mp3` → "make 4 versions" (the `paisa-board-video` skill).
