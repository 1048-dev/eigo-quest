# Owner notes for the EIGO QUEST autopilot

The owner is traveling and talks to Claude from another computer. New instructions from the owner are added here
(newest at the bottom, each with a date heading). Read this file at the start of every improvement loop and follow
every item that is not yet done. Treat these exactly like updates in PLAN.md. Never push to this branch.


## 2026-12-25 ElevenLabs credits renewed (owner)
The owner says the ElevenLabs plan/credits were renewed on Dec 25, so credits are available again (the "28 left" from loop 211 is old).
1. First check the REAL remaining credits from the API (GET https://api.elevenlabs.io/v1/user/subscription:
   character_limit - character_count, never print the key). Trust the API, not the local record.
2. If credits are available: apply OPS_LATER (the 257 voice-changing fixes waiting since loop 211) and the other waiting
   voice fixes, run tts:generate with --reserve 20000, audit the new audio, check:all, deploy, verify (silent).
3. If the API still says almost 0, do nothing with voice and write the exact numbers in MORNING.md (Japanese).
Never buy anything and never turn on auto top-up. Report credits used/left in MORNING.md.
