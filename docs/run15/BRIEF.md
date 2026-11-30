# Run 15 - make the lesson a real lesson + human voice (read earlier BRIEF.md files; this file wins)

You are working ALONE on the owner's Windows PC. Never ask questions. Record decisions in docs/run15/PROGRESS.md (Japanese).
If a docs/run14 folder exists from an interrupted run, reuse what is good and finish it; this run replaces run 14.

## Owner feedback after trying lesson 1 on the live site
1. The board showed "hello" but grade-1 children cannot read yet. The teacher must SAY the English first.
2. Ms. Emma sounds robotic. The owner has a paid ElevenLabs subscription: use it for a human voice.
3. She speaks far too slowly.
4. When the child is asked to say "Hello", the lesson moves on even if the child says nothing. It feels like a video playing, not a lesson.

## What to build
A. Listen-first teaching (all lessons, strongest for worlds 1-6): whenever a new word/expression/TPR command appears, Emma says it in English first (twice), then the child repeats, then a short Japanese explanation.
   No English item is ever only shown and not spoken. The board shows a BIG picture (emoji) as the main element, English text smaller; worlds 1-2 may reveal spelling after hearing.
   Tap any word on the board, flashcards and recap to hear it again.
B. Speaking must be checked before moving on (teacher repeat-after-me segments, pronunciation step, TPR say-it parts, conversation):
   - Listen with the Web Speech API (en-US, interim results). Compare with the target using lenient child-friendly matching (normalize case/punctuation, accept close variants, fuzzy/phonetic similarity).
   - Correct: praise, then continue. Not correct or silence: Emma models again and the child tries again. After 3 tries show a "つぎへ" button. NEVER auto-advance on a timer.
   - No microphone / not supported / permission denied: show a big "いえたよ！" button and wait for it (no timer). Explain mic permission kindly once.
   - Record the result (attempts, success) for mastery. Works offline. Tests for the matcher and the no-auto-advance rule.
C. Natural speed: default rate about 1.0, idle gaps between segments cut roughly in half, speed buttons ゆっくり 0.85 / ふつう 1.0 / はやい 1.15 remembered per device.
   Browser TTS fallback: pick the most natural voice available (Natural/Neural/Online/Enhanced/Premium/Siri/Google), speak sentence by sentence, never read symbols or emojis.
D. ElevenLabs voice (key: ELEVENLABS_API_KEY in the owner's secrets file; never print it, never commit it, never put it in Vercel):
   - scripts/tts-generate.ts: pre-generate one audio file (mp3) per teacher segment and per vocabulary word/expression, with one warm female multilingual voice for Ms. Emma
     (multilingual model so Japanese and English use the same voice). Pick a suitable voice from the account's available voices, record the voice id in a config file (not secret).
   - First run a dry count of characters. Check the remaining character quota of the subscription via the API, generate in priority order (lessons 1-360 teacher lines and words first, then onward)
     and stop at about 90% of the remaining quota; the script must be resumable (skip files that already exist) so it can continue next month. Retry with backoff on rate limits.
   - Upload the files to the existing production storage (Vercel Blob or the configured storage) and write a manifest; the player uses the audio when it exists, otherwise browser TTS.
   - Record in docs/run15/VOICE.md (Japanese): voice name, how many lessons have audio now, characters used, how to continue next month (one command), and that commercial use depends on the owner's plan.
E. Deploy to the existing Vercel production project (npx --yes vercel@latest deploy --prod --yes) and verify the live site with the site password from the secrets file (never print it).

## Rules
- Every phase: tsc, vitest, next build pass; git add -A; git commit (Japanese). Never put a company name in the product. Local DB checks: port 5544 only (never 5432).
- Final check: npm run check:all (full). Long scripts print progress and have timeouts.
