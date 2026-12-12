## Summary
Replays Practice #08 with the supplied Week 08 archive, replacing the earlier reconstructed defective function with the official one. The original Week 07 project was unavailable, so the baseline is an explicitly reconstructed compatible suite.

## Changes
Official canBook pasted unchanged in `e370d05`. Two red regressions committed in `4d9d151`. Fixed strict overlap in `96ce0fa` and mutation in `e6c4f30`. The page calls the repaired booking module.

## How to test
From `week-08/app`, run `npm ci`, `npm test` and `npm run build`. From `week-08`, run `python tests/check_debugging.py` and `python tests/validate_submission.py`.

## Evidence
17/17 baseline, both named regressions fail before fixes, 19/19 final. Official checker 31/31 and validator 15/15. See the [report](week-08/lab-report.md) and [raw results](week-08/evidence/).

## AI usage
Two fresh Codex reviewers received the same diagnostic input. One received the bug-detector procedure in a declared prompt-only simulation. Codex drafted the report and conclusion. See [disclosure](week-08/AI_USAGE.md).
