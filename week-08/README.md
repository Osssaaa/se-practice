# Week 08 — Fix and Improve a Buggy Codebase

Workflow: REPRODUCE → LOCALIZE → EXPLAIN → PATCH → VERIFY → IMPROVE

| Path | What |
|---|---|
| `app/` | Week 07 app moved here (`git mv week-07/app week-08/app`) |
| `buggy/booking.ts` | the provided broken `canBook` (BUG-A, BUG-B) |
| `skills/bug-detector/SKILL.md` + `bug-detector.zip` | the debugging skill |
| `chats/` | exact inputs and outputs of the two diagnosis chats |
| `evidence/` | raw test runs and rendered images of them |
| `tools/self_check.py` | local re-check of the handout's checker rules |
| `lab-report.md`, `AI_USAGE.md`, `submission.yml` | the write-up |

Run:

    cd week-08/app && npm install && npm test
    cd week-08 && python3 tools/self_check.py
    # official checkers from Week_08.zip, if present:
    cd week-08 && python tests/check_debugging.py && python tests/validate_submission.py
