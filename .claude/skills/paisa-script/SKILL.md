---
name: paisa-script
description: Find a fresh, non-generic Indian "paisa asal mein kahan se aata hai" topic and write its researched Hindi voiceover script for Paisa Explain (8 topic cards, then the full script package with hooks, hisaab table and voice directions). Use when the user asks for video topics, ideas, "naya topic", "script likho", "topic dhundo", a Paisa Story script, or starts a new Paisa Explain video without a script.
---

# Paisa Story: topic + script

The source of truth is the user's own prompt: **`writing/SCRIPT-PROMPT.md`** (in `/home/ajmal/p/claude video`).
Read it in full every time and follow it exactly: roles, the two-turn chat flow and shortcuts, the 8 territories, the
freshness filter (20+/25), hook formulas and rules, word budget (140 words/min), story spine, retention, language,
characters, accuracy, the exact Turn 1 and Turn 2 output formats, the final self-check. This skill only adds how it
plugs into this repo. Where this file and the prompt disagree on the script itself, the prompt wins.

## Before Turn 1
- Read `writing/topics-used.md` and never offer a topic (or a near-copy of one) that is already there.
- Research on the web. This machine has no WebSearch tool, so: `"/home/ajmal/p/claude video/engine/pe" news
  "<query>" 10` lists this month's Indian headlines (Google News RSS) for "Abhi Kyun" and topic discovery; run several
  queries across the 8 territories (e.g. "new rules December", "GST council", "mandi commission", "toll plaza fee").
  Then read the primary sources themselves (PIB, RBI, GST Council, ministry and state notifications, tenders, court
  orders) with WebFetch / ctx_fetch_and_index for every number. Every card needs 1–2 real links (the source page,
  not the Google News redirect).
- Default duration for this channel: **Shorts 60 sec** (the board-video pipeline is proven at ~60 s, 1 version
  ≈ 2–6 min to render). Longer durations work but need proportionally more boards and render time; say so if asked.
- Prefer topics that a board video can show well: a sum that splits step by step (receipt / coins / flow), a
  growth-vs-flat comparison (chart), or a family moment (notebook). Say in "Hisaab Kya Lagega" which numbers will land.

## After Turn 2 (the script package)
1. Make the film folder: `"/home/ajmal/p/claude video/engine/pe" new <slug>` (short English slug, e.g. `mobile-tower-rent`).
2. Save the whole package (all 10 parts, exactly as sent) to `films/<slug>/script.md`, and the VOICEOVER SCRIPT
   alone (plain text, nothing else) to `films/<slug>/script.txt`: the user pastes it into ElevenLabs, and
   `pe transcribe` uses it as the whisper prompt.
3. Turn the HISAAB TABLE + ACCURACY NOTE into `films/<slug>/FACTS.md` (line | claim | status: Official / Reported /
   Calculated with formula / Story assumption, with links). Story-assumption numbers are shown on screen with the
   `EXAMPLE · MAAN LO` source line.
4. Add one line to `writing/topics-used.md`: date · slug · title · territory · duration · status (scripted).
5. Tell the user, in Hinglish: the files are saved; record `script.txt` with the VOICE DIRECTIONS (ElevenLabs, the
   same voice as before), save the MP3 as `films/<slug>/audio/vo.mp3`, then say how many storyboard versions they
   want. That hand-off continues with the **paisa-board-video** skill.
   If the ElevenLabs MCP is connected, Claude can record it instead. **Default voice (user, 2026-12-15): male only,
   "Arjun - Indian Hinglish"** (`3GWSpjn7tfVISB5tun6E`) for BOTH the Hinglish film and the English variant
   (`films/<slug>-en/`). Male first-person verbs ("बताता हूँ", "दिखाता हूँ"). No female voices (Laura and Zara are retired;
   their old takes stay in `audio/v3-laura/`, `audio/v3-zara/`). Model `eleven_v4`, generations_count 1; put the
   tagged take text ([warmly], [curious], [pause]…) in `audio/male-arjun/script.txt`, keep `script.txt` tag-free, and
   download the result to `audio/vo.mp3`. Arjun's takes ran ~88–99 s for ~250–290 words (Hinglish).
   Credits: the account is on the FREE plan (10,000 credits/month, ~1 credit per character; a ~1,400-character script
   costs ~1,500 with tags); check account_get_usage before recording and never re-generate to retry.

## House override: voiceover language (user, 2026-12-14)
The user found pure Hindi unnatural. This overrides the prompt's language step for the VOICEOVER SCRIPT:
- Write everyday mixed Hinglish, the way people talk now: Hindi words in Devanagari, common English words in English
  (government, budget, tax, loan, loss, profit, average, total, pending, plan, month, actually, next time, twist).
- Speak every number in English words in the script ("twenty-six rupees", "लगभग twenty-three thousand crore",
  "one point one seven crore"); round big figures aloud ("लगभग") and show the exact figure on screen.
- No ₹ signs or digits in script.txt (the voice would read them in Hindi); keep ~125–135 words for ~55 s.
- The old pure-Hindi scripts of the first five films are kept as `script-v1-hindi.txt`.

## Notes for the video stage (don't put any of this in the script)
- Captions in the board films are Roman Hinglish with ₹ numbers (`pe cues` drafts them from the voice); the
  voiceover script is mixed Hinglish (see the house override above).
- The prompt's CTA ("comment में सिर्फ एक word लिखो — ___") becomes the last board's pinned COMMENT card.
- Keep the PLAN.md beats in the prompt's spine order; the "उल्टा है।" flip is the turn board (sub drop in the music).
