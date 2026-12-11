## Summary
Week 08: I reproduced the two seeded bugs in `canBook` with failing tests, diagnosed them with and without the `bug-detector` skill, and fixed each bug with a one-line change. The full suite is now green: 16/16.

## Changes
- `week-07/app` → `week-08/app` (`git mv`). Pasted the provided buggy `canBook` unchanged.
- Added regression tests **BUG-A** (touching endpoints, AC4) and **BUG-B** (input array changed, AC6). Both fail on the buggy code (`de16e94`).
- **Fix BUG-A** (`78a54fe`): `<=` → `<` in the overlap check.
- **Fix BUG-B** (`379e9f5`): removed `(bookings as Booking[]).push(request)`.
- Added `skills/bug-detector/SKILL.md` and `bug-detector.zip`, the two chat transcripts, evidence, `lab-report.md`, `AI_USAGE.md` and `submission.yml`.

## How to test
```bash
cd week-08/app && npm install && npm test        # 16 passed
cd .. && python3 tools/self_check.py             # 47/47
python tests/check_debugging.py && python tests/validate_submission.py   # official, from Week_08.zip
```

## Evidence
- Raw runs: `evidence/run-1…5*.txt`, with PNGs rendered from them: baseline 14/14 → buggy 13/14 → red 13/16 → after A 14/16 → final 16/16.
- Chats: `chats/input-*.md` (98 % alike) and `chats/output-*.md`, verbatim. Each claim is judged against the code in lab-report §7.
- Skill: the prompt-only simulation is declared, so there is no install screenshot.

## AI usage
Level D. Claude did the setup, tests, patches, chat runs and the report drafts; the details are in `AI_USAGE.md`. The Week 07 app and the buggy `canBook` are reconstructions, because `Week_08.zip` was not available to the AI. The official checkers had not been run when this was written (see lab-report §10).
