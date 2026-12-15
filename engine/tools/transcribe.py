"""Word timestamps for a film's voiceover -> <film>/audio/words.json.
Run: ~/.venvs/media/bin/python engine/tools/transcribe.py <film folder> ["prompt: key words of the script"]  (or: engine/pe transcribe <film>)"""
import json, os, sys, whisper
HERE = os.path.abspath(sys.argv[1])
m = whisper.load_model("small")
prompt = sys.argv[2] if len(sys.argv) > 2 else open(os.path.join(HERE, "script.txt")).read()[:800] if os.path.exists(os.path.join(HERE, "script.txt")) else "Hinglish money explainer. Rupaye, lakh, crore, EMI."
r = m.transcribe(os.path.join(HERE, "audio", "vo.mp3"), language="en", word_timestamps=True, beam_size=5, fp16=False, initial_prompt=prompt)
out = [{"t0": round(s["start"], 3), "t1": round(s["end"], 3), "text": s["text"].strip(),
        "words": [{"w": w["word"].strip(), "t0": round(w["start"], 3), "t1": round(w["end"], 3)} for w in s["words"]]} for s in r["segments"]]
json.dump(out, open(os.path.join(HERE, "audio", "words.json"), "w"), ensure_ascii=False, indent=1)
for s in out: print(f"[{s['t0']:6.2f}-{s['t1']:6.2f}] {s['text']}")
json.dump([{"t0": s["t0"], "t1": s["t1"], "text": s["text"]} for s in out], open(os.path.join(HERE, "audio", "lines.json"), "w"), ensure_ascii=False, indent=1)
