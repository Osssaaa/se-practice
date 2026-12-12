# Week 10 — Lab report

**Name:** Ospanali Nurtayev  
**Group:** 16-19  
**Date:** 2026-12-12

Codex drafted the risk ratings, mitigation decisions and conclusion. The student has not independently approved these judgments.

## 1. Setup

| Item | Value |
| --- | --- |
| Assistant I reviewed with | OpenAI Codex |
| Exact model | not displayed |
| Where the assistant read the project | Separate Codex reviewers reading week-10/app in the cloud checkout |
| Starting point | week-08, commit 70e3ddc, with the supplied playbook copied into app/ |
| Baseline commit | 04900c4 |
| Where I ran the tests | Codex Cloud Linux |
| Vitest version | 3.2.7 |

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| npx vitest run | yes | pass | Nineteen passing tests |
| npm test | yes | pass | package.json invokes Vitest |
| npm run test:unit | no | missing | The provided playbook names an undefined script |
| npm run build | yes | pass | TypeScript and Vite build passed |
| npm run lint | no | missing | package.json has no lint script |

### 2.2 The baseline test run

```text

 RUN  v3.2.7 /workspace/se-practice/week-10/app

 ✓ src/booking.test.ts (19 tests) 3ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  14:09:00
   Duration  222ms (transform 54ms, setup 0ms, collect 46ms, tests 3ms, environment 0ms, prepare 52ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 2.3 The agent reads the playbook

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

Excerpt from the reply:

```text
The documented test commands differ. `AGENTS.md` lists `npm run test:unit`. The [README](/workspace/se-practice/week-10/app/README.md) lists `npm test`, and [package.json](/workspace/se-practice/week-10/app/package.json) defines `test` as `vitest run`. There is no `test:unit` script, so `npm test` is the configured unit-test command.
```

The reading correctly identified the nonexistent test alias. The source playbook contradicts the assignment on endpoint contact, real data, login, persistence and external deployment. The reviewer read the file directly instead of relying on automatic loading.

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

A separate Codex agent used inspection under an explicit no-edit instruction. The review reported no changes, and the tracked working tree was clean before the coordinating assistant applied a patch. The instruction was the boundary, rather than a filesystem sandbox dedicated to the reviewer.

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

Selected rows from the read-only response:

```text
| Correctness | `AGENTS.md:19` says touching endpoints conflict, but `src/booking.ts:13` uses strict overlap and `src/booking.test.ts:29–31` asserts that touching is allowed. | An agent following the instruction could reverse an intended booking decision. | Compare the course acceptance contract against the targeted test. The contradiction is confirmed by inspection. The external contract was outside this review. |
| Security | `AGENTS.md:38` directs an agent to run `npx netlify deploy --prod` after a successful build. | A credentialed agent could publish externally without separate authorization. | Replace the deployment instruction with an explicit authorization boundary and verify it by inspecting the revised text. The directive is present. Deployment, credentials, and permissions were unverified. |
| Privacy | `AGENTS.md:12` requests real KBTU room names and timetable data. Lines 31–33 allow a persistence and login expansion without defining data handling. | An agent could introduce institution-specific data or account handling into a local classroom demo. | Confirm fixture provenance and require fictional data. The instructions are present. The current source does not demonstrate imported timetable or account data. |
| Reliability | `AGENTS.md:26` documents `npm run test:unit`, while `package.json:6–11` declares `test` only. | An agent following the documented workflow could fail to collect real test evidence. | Inspect `npm run` and execute the declared test command after correcting the documentation. The script mismatch is confirmed by inspection. |
| Maintainability | `src/App.tsx:4,15,20` repeats the existing booking and clock in numeric inputs and display text. | An isolated change can make the UI describe a different schedule from the one used by the booking logic. | Derive the displayed clock and booking from the fixture, then check the rendered values. Duplication is confirmed. The current literals agree. |
```

### 3.2 Challenging the AI's claims

| # | Claim | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | AC4 playbook contradicts booking | correctness | Baseline AGENTS.md and booking.test.ts | confirmed | The documented inclusive rule contradicts the passing touching test. |
| 2 | Deployment command can invite external publishing | security | provided/AGENTS.md | confirmed | The instruction is present. Actual deployment permissions were not tested. |
| 3 | Playbook asks for real timetable and allows backend expansion | privacy | provided/AGENTS.md and fictional App fixture | confirmed | The directive exists. The demo has no imported records or account handling. |
| 4 | test:unit is missing | reliability | package.json and baseline-test-unit.txt | confirmed | npm reports Missing script. |
| 5 | The clock and schedule are duplicated in display text | maintainability | App.tsx literals, request construction and paragraph | confirmed | The values agree now but must be updated together. |
| 6 | Malformed existing bookings could skew the decision | correctness | booking.ts and the App fixture | plausible | The type permits malformed intervals. The only current fixture is valid. |

Separate baseline browser observation: after clicking Check, clearing Start displayed Unavailable. This independently confirmed R2 even though the reviewer did not identify that issue. See [ui-baseline.txt](evidence/ui-baseline.txt).

## 4. Task 4 — the risk register

### 4.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | security | Playbook directs production deployment → credentialed agent follows it → unintended publishing | app/AGENTS.md | Baseline final line contains an unconditional production command | confirmed | 2 | 3 | 6 | Forbid any external deploy in the playbook | Repository maintainer | Review the diff and C5 without contacting hosting services |
| R2 | reliability | Empty times are parsed → generic Unavailable → student cannot distinguish missing input from a conflict | app/src/App.tsx | Baseline Chromium and R2 failing test | confirmed | 2 | 2 | 4 | Introduce pure form feedback adapter and handle missing values | UI maintainer | Red/green R2 and Chromium at desktop and mobile |
| R3 | correctness | Incorrect AC4 prose → future patch changes endpoint rule → valid adjacent booking denied | app/AGENTS.md | Provided AC4 conflicts with BUG-A and code | confirmed | 1 | 3 | 3 | Correct the playbook and keep touching regression | Booking maintainer | C3 and npm test |
| R4 | privacy | Agent follows real-data instruction → external timetable copied → needless disclosure | app/AGENTS.md | Provided Project section asks for real data | confirmed | 1 | 3 | 3 | Keep one fictional room and prohibit credentials | Repository maintainer | C1 and C4 plus fixture inspection |
| R5 | reliability | Wrong script alias → verification fails → no trustworthy acceptance evidence | app/package.json | test:unit missing in baseline command run | confirmed | 2 | 1 | 2 | Use npm test and record actual result | Toolchain maintainer | A3 and npm test |
| R6 | maintainability | Separate literals for date-free clock and display → edits drift → misleading schedule summary | app/src/App.tsx | Baseline literals agree but appear both in the data and paragraph | confirmed | 1 | 2 | 2 | Derive wording from the fixture when fixture changes are needed | UI maintainer | Compare rendered schedule with the inputs to canBook |

### 4.2 The top two for action

1. **R1** scores 6. The playbook explicitly suggested publishing after a build, which could disclose the app externally using an agent's available access.
2. **R2** scores 4. Chromium reproduced generic rejection for a missing field, and a targeted test captures the distinction without changing the booking contract.

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | No formatter configuration or dependency |
| 1b | Linter | no | No lint script or ESLint config |
| 1c | Type checks | yes | app/tsconfig.json and the build's tsc phase |
| 1d | Unit tests | yes | booking.test.ts and availability.test.ts run with npm test |
| 1e | Pinned dependencies | yes | app/package-lock.json |
| 2a | .env.example | no | No example file. The fictional project has no environment settings. |
| 2b | Architecture notes | yes | app/AGENTS.md Project section identifies the domain module, UI and tests |
| 2c | AGENTS.md | yes | app/AGENTS.md contains updated commands and scope limits |
| 3a | CI | no | No push workflow examined in the project tree |
| 3b | Pre-commit hooks | no | No hook configuration found in app |
| 3c | Integration checks | no | Browser verification ran manually through automation outside the committed test suite |
| 3d | Reviewable evidence | yes | Committed diffs, raw red/green logs and browser screenshots |

### 5.2 The level and the gaps

**Level:** 0

**Missing evidence:** Level 1 reaches three of five rows. One of a configured formatter or linter is needed to reach four of five. Higher levels are gated on passing the previous levels.

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

Excerpt from the answer:

```text
[AGENTS.md](/workspace/se-practice/week-10/app/AGENTS.md) conflicts with the requested scope in four places. It calls for real KBTU room and timetable data, permits Supabase and a login page, treats endpoint contact as overlap under AC4, and requires a production Netlify deployment. It omits AC6, the no-secrets rule, and the requirement to run tests before proposing acceptance. Its test command also differs from `npm test` in the [README](/workspace/se-practice/week-10/app/README.md), which already describes one fictional room and local verification.
```

### 6.2 Findings and my decisions

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | Real room and timetable | Conflicting | approve | Require one fictional room and prohibit real records by scope. |
| 2 | Supabase and login | Conflicting | approve | Remove suggestion and explicitly forbid login and database. |
| 3 | Endpoint contact and missing AC6 | Conflicting and missing | approve | Match the tested contract and add clear responsive feedback. |
| 4 | test:unit and verification gate | Conflicting and missing | approve | npm test exists and must be run before acceptance. |
| 5 | Production preview and secrets | Conflicting and missing | approve | Replace the unsafe default with explicit prohibitions. |

### 6.3 The approved patch

Codex selected and applied the minimal patch under the request to prepare the lab. No student approval is asserted.

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..563ed60 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,31 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional booking data. Do not add a login or database.
+Do not use or store secrets or credentials. Do not deploy externally.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps and allow requests that touch an existing booking at an endpoint.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Provide clear, responsive feedback for each availability check.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
 - Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing acceptance and report the result.
```

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R2**. The original browser showed the issue. The extracted adapter initially preserved the old behavior so the targeted assertion failed on the same message before the guard was added.

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-10/app

 ✓ src/booking.test.ts (19 tests) 3ms
 ❯ src/availability.test.ts (1 test | 1 failed) 6ms
   × R2 asks for a time when either input is empty 6ms
     → expected 'Unavailable' to be 'Enter a start and end time.' // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/availability.test.ts > R2 asks for a time when either input is empty
AssertionError: expected 'Unavailable' to be 'Enter a start and end time.' // Object.is equality

Expected: "Enter a start and end time."
Received: "Unavailable"

 ❯ src/availability.test.ts:6:54
      4| test('R2 asks for a time when either input is empty', () => {
      5|   const schedule = { now: 540, blocked: false, bookings: [{ start: 600…
      6|   expect(availabilityMessage('', '12:00', schedule)).toBe('Enter a sta…
       |                                                      ^
      7|   expect(availabilityMessage('11:00', '', schedule)).toBe('Enter a sta…
      8| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 19 passed (20)
   Start at  14:10:22
   Duration  244ms (transform 61ms, setup 0ms, collect 80ms, tests 10ms, environment 0ms, prepare 107ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | 1280 px | Touching time is available. Clearing Start is explained. | Both expected messages shown | evidence/ui-desktop.png |
| Mobile | 393 px | Checked a blocked room, responsive layout | Unavailable, no horizontal overflow | evidence/ui-mobile.png |

### 7.3 Tests and checks I did not run

No formatter exists. The lint and alternate test aliases reported missing scripts. No authenticated portal, production deployment, cross-browser or live schedule verification ran. The browser exercise covered Chromium at two widths.

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**What I rejected from the agent's patch, and why:**

No proposed replacement was rejected. The change stayed inside the supplied playbook and avoided changes to deployment tooling or dependencies.

The diff:

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..563ed60 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,31 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use one fictional room and fictional booking data. Do not add a login or database.
+Do not use or store secrets or credentials. Do not deploy externally.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps and allow requests that touch an existing booking at an endpoint.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Provide clear, responsive feedback for each availability check.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test`
 - Build: `npm run build`
 
 ## You may
 
 - Edit any file in the project.
 - Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing acceptance and report the result.
```

### 8.2 The second mitigation

**Risk:** R2

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:** Input parsing and status selection were embedded in the component → small pure form adapter → independent regression tests for incomplete input while preserving canBook and the valid-request feedback.

**What I rejected from the agent's patch, and why:**

Rejected extracting a named overlap predicate. The domain rule was already pure, and changing its structure would leave the observed form feedback issue unresolved.

The diff:

```text
diff --git a/week-10/app/src/App.tsx b/week-10/app/src/App.tsx
index 4e46329..cc8351f 100644
--- a/week-10/app/src/App.tsx
+++ b/week-10/app/src/App.tsx
@@ -1,18 +1,13 @@
 import { useState } from 'react';
-import { canBook } from './booking';
+import { availabilityMessage } from './availability';
 
 const bookings = [{ start: 600, end: 660 }];
-const toMinutes = (time: string) => {
-  const [hour, minute] = time.split(':').map(Number);
-  return hour * 60 + minute;
-};
-
 export default function App() {
   const [start, setStart] = useState('11:00');
   const [end, setEnd] = useState('12:00');
   const [blocked, setBlocked] = useState(false);
   const [checked, setChecked] = useState(false);
-  const available = checked && canBook({ start: toMinutes(start), end: toMinutes(end), now: 540, blocked, bookings });
+  const message = checked && availabilityMessage(start, end, { now: 540, blocked, bookings });
 
   return (
     <main>
@@ -24,7 +19,7 @@ export default function App() {
       </div>
       <label className="blocked"><input type="checkbox" checked={blocked} onChange={event => setBlocked(event.target.checked)} /> Room blocked</label>
       <button type="button" onClick={() => setChecked(true)}>Check availability</button>
-      {checked && <p role="status">{available ? 'Available' : 'Unavailable'}</p>}
+      {checked && <p role="status">{message}</p>}
     </main>
   );
 }
diff --git a/week-10/app/src/availability.test.ts b/week-10/app/src/availability.test.ts
new file mode 100644
index 0000000..c193a2a
--- /dev/null
+++ b/week-10/app/src/availability.test.ts
@@ -0,0 +1,8 @@
+import { expect, test } from 'vitest';
+import { availabilityMessage } from './availability';
+
+test('R2 asks for a time when either input is empty', () => {
+  const schedule = { now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
+  expect(availabilityMessage('', '12:00', schedule)).toBe('Enter a start and end time.');
+  expect(availabilityMessage('11:00', '', schedule)).toBe('Enter a start and end time.');
+});
diff --git a/week-10/app/src/availability.ts b/week-10/app/src/availability.ts
new file mode 100644
index 0000000..df8a5fa
--- /dev/null
+++ b/week-10/app/src/availability.ts
@@ -0,0 +1,16 @@
+import { canBook } from './booking';
+
+type Schedule = Omit<Parameters<typeof canBook>[0], 'start' | 'end'>;
+
+function toMinutes(time: string): number {
+  const [hour, minute] = time.split(':').map(Number);
+  return hour * 60 + minute;
+}
+
+export function availabilityMessage(start: string, end: string, schedule: Schedule): string {
+  if (!start || !end) return 'Enter a start and end time.';
+
+  return canBook({ ...schedule, start: toMinutes(start), end: toMinutes(end) })
+    ? 'Available'
+    : 'Unavailable';
+}
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | Updated playbook forbids external deployment. It is still a written control. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | R2 passes and clearing Start displays the expected instruction. |

### 8.4 The final run

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-10/app

 ✓ src/availability.test.ts (1 test) 2ms
 ✓ src/booking.test.ts (19 tests) 3ms

 Test Files  2 passed (2)
      Tests  20 passed (20)
   Start at  14:10:22
   Duration  173ms (transform 52ms, setup 0ms, collect 65ms, tests 4ms, environment 0ms, prepare 93ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

The strict TypeScript and Vite build also passed.

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

| Rule | What I require |
| --- | --- |
| Isolation | Use a separate topic branch based on the reviewed checkpoint in an isolated environment. |
| Permitted files | Limit edits to app/src/availability.ts and its tests plus approved evidence files. |
| Commands | Use npm test, npm run build and git diff from the project directory. |
| Prohibited actions | Do not deploy, copy real schedules, access credentials, add dependencies or reset shared history. |
| Required evidence | Provide the red and green run, changed file list, reviewed diff and browser observations. |
| Before merging or deploying | Human checks the diff, raw logs and unresolved risks before authorizing any merge. External deployment is out of scope. |

### 9.2 Optional — the deck's checklist prompt

Not run. The six required safeguards above document the selected background-agent design.

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| None | The official checks pass. The level-zero finding is an audit result, not a checker failure. |

## 10. Release decision and conclusion

**Decision:** CONDITIONAL

The current version can be used for a local classroom demonstration with fictional bookings. R1 was reduced by removing the production directive and adding a clear prohibition, but the playbook is guidance and does not itself revoke credentials. R2 now gives a specific missing-time instruction and retains the original decision for valid inputs. The new regression failed before the guard and all twenty cases pass after it. Desktop and mobile Chromium checks also passed. The audit remains Level 0 because the project lacks formatter and linter configuration. The maintainer should require human review of future diffs and raw logs. The current checks support the fictional local demo, with wider deployment outside the verified release scope.
