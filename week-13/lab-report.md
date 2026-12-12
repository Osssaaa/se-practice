# Week 13 — Team Workflow

**Name:** Ospanali Nurtayev  
**Group:** 16-19  
**Date:** 2026-12-12

Codex prepared the author-side work and the written analysis. Human review remains pending.

## 1. Setup

| Item | Value |
| --- | --- |
| Starting point | week-12 |
| Baseline commit | 9f592f1 |
| Stack | React, TypeScript, Vite, Vitest 3.2.7 |
| Test command | npm test from week-13/app |
| My GitHub username | Osssaaa |
| My reviewer's GitHub username | MadiAdilet |
| The classmate whose PR I review | |
| AI chat for Parts 7–8 | OpenAI Codex |
| Its exact model | not displayed |

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| Item | Value |
| --- | --- |
| Setup command | npm ci from app |
| Test command | npm test from app |
| What app/.gitignore excludes | Environment files and generated dependency, build and coverage directories |

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:4:node_modules/	week-13/app/node_modules/
week-13/app/.gitignore:5:dist/	week-13/app/dist/
week-13/app/.gitignore:6:coverage/	week-13/app/coverage/
```

### 2.2 The baseline tests

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-13/app

 ✓ src/booking.test.ts (19 tests) 4ms
 ✓ src/comparison.test.ts (9 tests) 4ms
 ✓ src/explain.test.ts (12 tests) 5ms
 ✓ src/availability.test.ts (1 test) 2ms

 Test Files  4 passed (4)
      Tests  41 passed (41)
   Start at  14:30:41
   Duration  432ms (transform 179ms, setup 0ms, collect 241ms, tests 15ms, environment 0ms, prepare 208ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

## 3. Task 2 — the issues

### 3.1 Two issues

| Item | Issue #1 — message | Issue #2 — test |
| --- | --- | --- |
| GitHub number | #12 | #13 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | The message names the limit but omits the entered duration and next action. | The existing test checks the too_long result without pinning the message. |
| Expected behaviour | Show the submitted minutes, the max, and a next action. | Assert the 121-minute reason and exact actionable message. |
| Acceptance criteria | AC2 duration is greater than zero and at most 120 minutes. AC6 invalid inputs show understandable feedback. | C3 checks the 121-minute message and C2 remains available for 120 minutes. |
| Owner | Osssaaa | Osssaaa |
| Labels | enhancement | bug |
| Status | Open | Open |
| Linked to | #13 | #12 |

### 3.2 The board

[issues.png](evidence/issues.png) shows the live GitHub CLI issue list with both open issues and their labels. The terminal output is also saved. A separate Projects board was unnecessary because the brief allows the issue list.

## 4. Task 3 — the branch and the change

### 4.1 The branch

| Item | Value |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at 9f592f1 |

### 4.2 Its commits

| Commit | Message | Issue |
| --- | --- | --- |
| b02eb75 | Test actionable feedback for a 121-minute request (#13) | #13 |
| a961c4b | Explain the limit and next step for long requests (#12) | #12 |

### 4.3 The changed files

| File in app/ | What changed | Issue |
| --- | --- | --- |
| app/src/comparison.ts | Display-only too_long message uses the validated duration. | #12 |
| app/src/comparison.test.ts | Adds the exact C3 result and message assertion. | #13 |

### 4.4 The message, before and after

| Stage | Message for 11:30, 121 min |
| --- | --- |
| Before | The duration cannot exceed 120 minutes. |
| After | You entered 121 minutes. Choose 120 minutes or less. |

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time · Enter valid times and a positive whole-minute duration within the day. | invalid_time · Enter valid times and a positive whole-minute duration within the day. | PASS |
| C2 | 11:30, 120 min | available | available · Room A-101 is available for this interval. | available · Room A-101 is available for this interval. | PASS |
| C3 | 11:30, 121 min | too_long with the new message | too_long · The duration cannot exceed 120 minutes. | too_long · You entered 121 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap · The interval overlaps an existing booking. | overlap · The interval overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked · Room A-101 is blocked. | room_blocked · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | available | available · Room A-101 is available for this interval. | available · Room A-101 is available for this interval. | PASS |
| C7 | After C1–C6 | unchanged | unchanged · B1 600–660 and B2 840–900. | unchanged · B1 600–660 and B2 840–900. | PASS |

### 5.2 The suite on the branch

The regression in app/src/comparison.test.ts is **C3: 121 minutes stays too_long and gives an actionable limit**. It failed for the old message and passed with the new text. See [red run](evidence/c3-red.txt) and [build](evidence/after-build.txt).

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-13/app

 ✓ src/booking.test.ts (19 tests) 4ms
 ✓ src/comparison.test.ts (10 tests) 4ms
 ✓ src/explain.test.ts (12 tests) 7ms
 ✓ src/availability.test.ts (1 test) 1ms

 Test Files  4 passed (4)
      Tests  42 passed (42)
   Start at  14:31:40
   Duration  334ms (transform 126ms, setup 0ms, collect 164ms, tests 15ms, environment 0ms, prepare 186ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 5.3 Before and after

[before.png](evidence/before.png) shows C3 on the baseline. [after.png](evidence/after.png) shows the same form values and reason code on the feature branch, with a corrective action. Browser logs record all seven cases on both branches.

## 6. Task 5 — the pull request

| Item | Value |
| --- | --- |
| Pull request URL | https://github.com/Osssaaa/se-practice/pull/14 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Clarify the 120-minute limit in availability feedback |
| Issues linked | #12 and #13 |

```text
## Problem
Related to #12 and #13. The existing 121-minute feedback gives a limit without showing which duration was checked or what to do next.

## Changed files
- week-13/app/src/comparison.ts improves the too_long message only.
- week-13/app/src/comparison.test.ts pins the reason, result and message for C3.

## Test evidence
C1–C7 keep the same reason codes and do not change B1 or B2. C3 fails before the fix, then the complete suite passes 42/42. Evidence is committed on week-13.

[Before](https://github.com/Osssaaa/se-practice/blob/week-13/week-13/evidence/before.png) · [After](https://github.com/Osssaaa/se-practice/blob/week-13/week-13/evidence/after.png)

## Risks
Duration is interpolated only after validation and displayed as text. Human review is required before merge. Keep both issues open until the gate is satisfied.
```

## 7. Task 6 — the human code review

### 7.1 The review I received

| Item | Value |
| --- | --- |
| Reviewer | MadiAdilet |

| # | The reviewer’s comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | The 121-minute message now gives the entered value, the 120-minute limit, and a clear next step. Can you confirm the message also echoes a different valid over-limit input, such as 122 minutes, while keeping the same limit and guidance? A second input would catch a regression that accidentally hardcodes 121 in the UI message. | Verified on the current PR commit with a focused Vitest check. For 11:30 + 122 minutes the result is Unavailable with reason code `too_long`, and the message reads: “You entered 122 minutes. Choose 120 minutes or less.” The value is taken from the validated input. [Reply](https://github.com/Osssaaa/se-practice/pull/14#discussion_r4898957272) | No source change; verified on the current commit. |
| 2 | The booking logic already tests that exactly 120 minutes is allowed. Can you also confirm that the comparison function still reports an available room at the boundary, for example with run('11:30', '120', false) using these fixtures? That would verify the accepted case through the same path as C3. | Verified in the same focused Vitest check. With Room A-101, now 09:00, and the existing B1/B2 fixtures, 11:30 + 120 minutes returns `isAvailable: true` and reason code `available` through the same comparison function as C3. No code changes were needed to answer either question. [Reply](https://github.com/Osssaaa/se-practice/pull/14#discussion_r4898957325) | No source change; verified on the current commit. |

The submitted review status is COMMENTED. It contains two substantive questions, both answered in the corresponding GitHub threads. Formal approval remains pending. The [conversation capture](evidence/pr-review.png) displays the actual comments and replies retrieved from the GitHub API.

### 7.2 The review I gave

Skipped at the student's request. No reciprocal PR or review is claimed.

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

```text
Practice #13 in /workspace/se-practice/week-13. Simulate three read-only reviewers of git diff 9f592f1 fix/duration-feedback -- week-13/app (issue #12 duration feedback and #13 regression): security, performance, and test reviewer. Do not edit, write files or post to GitHub. Cite a real file and line per finding, include severity, and distinguish observations from hypotheses. No fabricated test results. Return at least one useful finding from each lens.
```

```text
Simulated three read-only reviewers for `9f592f1..fix/duration-feedback`. I inspected the Git diff and the branch’s source and tests. I made no edits, ran no tests, and posted nothing to GitHub.

| Reviewer | Severity | Finding | Evidence and verification |
|---|---|---|---|
| Security | Low | The new message echoes the raw duration string. The current path restricts it to one to four ASCII digits and renders it as React text, so inspection found no HTML injection on this path. Keeping the message tied to the parsed value would make the dependency on validation clearer and avoid displaying `0121` for a 121-minute request. | `week-13/app/src/comparison.ts:23–30,41–46`, `week-13/app/src/App.tsx:35`. Verify that ordinary nonnumeric duration input still receives the generic invalid message and that a leading-zero duration has the intended display. |
| Performance | Informational | The patch constructs one short string only for `too_long`. The duration limit returns before the booking loop, so this change adds no booking scan. There is no source evidence of a material performance regression. | `week-13/app/src/comparison.ts:41–47`, `week-13/app/src/booking.ts:12–19`. Inspection establishes the control flow. No timings were collected. |
| Tests | Low | The new unit test checks the precise 121-minute result object, including the actionable message. It calls the comparison function directly, so it cannot catch a regression where form submission or rendering stops showing that message. | `week-13/app/src/comparison.test.ts:35–40`, `week-13/app/src/App.tsx:19–22,31–35`. Verify through a browser submission that 121 minutes displays **Unavailable**, `too_long`, and the 120-minute limit. A paired 120-minute case can check the boundary with the same otherwise valid form inputs. |

No blocking issue was established by inspection.
```

### 8.2 The findings, classified

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| Security | Only validated digits reach the interpolated message and React renders it as text. | app/src/comparison.ts:23–30 and app/src/App.tsx:35 | low | confirmed | Traced the digits-only validation and JSX text child. Existing malformed input tests passed. |
| Performance | The message adds string formatting but no extra booking scan. | app/src/comparison.ts:41–47 and app/src/booking.ts:12–19 | low | confirmed | Checked rule order and diff. The too_long return predates the loop. No benchmark ran. |
| Tests | A direct unit test cannot cover form rendering. | app/src/comparison.test.ts:35–40 | low | confirmed | Verified independently in the Chromium C2 and C3 submissions and captured C3 before and after. |

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Context: Practice #13, test issue #13. Existing files week-13/app/src/comparison.test.ts and week-13/app/src/comparison.ts; npm test and npm run build. This is a specification request only, no tools, edits or external actions.
```

```text
## Practice #13 · Issue #13

Add a regression test in `week-13/app/src/comparison.test.ts` that verifies a 121-minute request is rejected. Use an isolated local feature branch named `test/issue-13-duration-limit`.

Inspect `week-13/app/src/comparison.ts` and the existing tests to follow the current validation API and test conventions. Use fictional test data for a future request in an unblocked room with no conflicting booking. Choose start and end times exactly 121 minutes apart so the duration limit is the only reason for rejection.

Limit work to repository inspection, the focused test edit, and local verification. From `week-13/app`, run `npm test` and `npm run build`. If the new test exposes a defect, preserve the failing test and report the failure for review.

Return the diff against the branch base, the output and exit status from both commands, and a draft PR title and description for issue #13. Keep the branch local and leave publishing, merging, and deployment outside the task. Merge requires human approval.
```

### 9.2 My background-agent task

| Item | Rule |
| --- | --- |
| Goal | #13, cover the 121-minute validation result and corrective message using fictional data. |
| Allowed files | Inspect app/src/comparison.ts. Edit only app/src/comparison.test.ts. |
| Allowed commands | git status, git diff, git log, reading files, npm test and npm run build from week-13/app |
| Runtime limit | 15 minutes, then report the last completed test and any blocker. |
| Sandbox | Separate task branch test/issue-13-duration-limit in an isolated local environment with no deployment access. |
| Forbidden | No secrets, production access, deployment, dependency changes, direct push to main or merge. |
| Must return | Branch name, diff, failing or passing test logs, and a proposed pull request description. |
| Human approval | A real reviewer validates the result and the author merges only after all five gates pass. |
| Rollback | Keep the base commit available and abandon the isolated changes if the task fails. Preserve logs and avoid hard resetting another checkout. |

### 9.3 The merge gate

| Gate | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR #14 links the two scoped issues #12 and #13. |
| Diff is focused; no secrets or unrelated changes | yes | fix.diff contains two app files and the comparison logic is unchanged. |
| Required tests pass and evidence is visible | yes | C1–C7 observed before and after; 42 passing tests and two browser captures. |
| Reviewer questions are answered | yes | Both GitHub threads contain verified replies. |
| Human reviewer approves before merge | no | GitHub records a COMMENTED review from MadiAdilet. Formal approval remains pending. |

**Decision:** NO MERGE

| Item | Status |
| --- | --- |
| Blocker and next step | Wait for MadiAdilet to formally approve PR #14, then check the gate again. |
| Merge commit | None. PR #14 and issues #12 and #13 remain open. |

```text
* a961c4b (fix/duration-feedback) Explain the limit and next step for long requests (#12)
* b02eb75 Test actionable feedback for a 121-minute request (#13)
* 9f592f1 (HEAD -> week-13) week-13: freeze Week 12 baseline and verify generated-file exclusions
*   c09f567 (origin/main, work) Merge pull request #2 from Osssaaa/week-08
|\  
| * 81d8faa Match submission.yml to course format; update commit hashes and name in report
| * 278777b Add lab report, AI_USAGE, submission.yml, PR description, self-check script and rendered evidence
| * 379e9f5 Fix BUG-B: remove push so canBook never changes the bookings array (AC6); suite 16/16
| * 84fbe42 Add bug-detector skill (+zip) and the two diagnosis chats (inputs/outputs verbatim)
```

### 9.4 The evidence trace

| Item | Evidence |
| --- | --- |
| Issue IDs | #12 and #13 |
| Branch | fix/duration-feedback |
| Commit IDs | b02eb75 and a961c4b |
| Pull request | #14 |
| Reviewer | MadiAdilet, formal approval pending |
| Test result | 7/7 browser cases unchanged, C3 copy improved, 42/42 passing Vitest tests |
| Final merge status | NO MERGE, awaiting peer approval |

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| A1 | The C3 regression exists and passes on fix/duration-feedback. This branch still holds the baseline because the merge gate is open. |
| L1 | The reciprocal review was skipped at the student’s request. |
| L7 | The classmate commented and both questions were answered. Formal approval is pending. |
| L8 | The reciprocal review was skipped at the student’s request. |

## 10. Reflection

*Drafted by Codex. The worksheet asks for the student's own reflection.*

The wording change in C3 was small, but running all seven cases twice separated a message change from a rule change. The baseline correctly returned too_long. The new assertion failed only because the old feedback did not identify the entered value or the next action. On the fix branch C2 still accepted exactly 120 minutes, and C7 showed the same two bookings. The simulated AI review pointed out that a function test alone cannot demonstrate the text actually appears on the form, so the browser runs and captures matter. The merge gate served a different purpose from tests. Green checks and a short diff still leave the formal approval gate open, so the feature PR and the two issues remain open.
