# SIS #05 — Report

**Name:** Ospanali Nurtayev
**Group:** 16-19
**Date:** 2026-12-11

The assistant drafted the assessment, scores, decisions and reflection at the student's request. The evidence records the actual local runs.

## 1. Setup and the project

| | |
| --- | --- |
| Project | Smart Campus booking. Checks room availability for a requested interval. |
| Language and stack | TypeScript, Node.js 24.22.3 and Vitest 2.1.9 |
| Where it comes from | Smart Campus, copied unchanged from week-08/app in this repository |
| Baseline commit | c52d537 |
| Assistant | OpenAI Codex and a separate Codex review agent |
| Exact model | not displayed |
| Where I ran the commands | Codex Cloud Linux terminal |

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where and what it does |
| --- | --- |
| Entry points | project/src/booking.ts exports canBook and the Booking interface |
| Modules | project/src/booking.ts validates intervals and evaluates same-room overlaps |
| Dependencies | project/package.json declares TypeScript and Vitest, pinned by project/package-lock.json |
| Tests | project/tests/booking.test.ts covers 16 original behaviors |
| Build / run scripts | project/package.json runs Vitest. project/tsconfig.json configures strict no-emit checking. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| npm test | test | yes | pass | Ran the unchanged 16-case suite |
| ./node_modules/.bin/tsc --noEmit | type | yes | pass | Strict type check succeeded with no diagnostics |
| npm run build | build | no | missing | package.json declares only a test script |

### 2.3 Baseline output

```text

> smart-campus-booking@1.0.0 test
> vitest run


 RUN  v2.1.9 /workspace/se-practice/sis-05/project

 ✓ tests/booking.test.ts (16 tests) 3ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  20:15:27
   Duration  207ms (transform 43ms, setup 0ms, collect 36ms, tests 3ms, environment 0ms, prepare 57ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Comparison-only endpoint checks admit NaN | Baseline project/src/booking.ts lines 17–18, reproduced by R1-before.txt | fact |
| 2 | Blank room identifiers are accepted | Baseline project/src/booking.ts lines 19–23, reproduced by R2-before.txt | fact |
| 3 | No automatic project checks on push | The baseline tree includes package.json and no CI workflow | fact |
| 4 | Long schedules could be expensive if exposed through a service | Baseline project/src/booking.ts line 19 scans the array once. No service or load test exists. | assumption |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it |
| --- | --- | --- |
| AC1 | A free interval is allowed | T01 and T02 |
| AC2 | An overlapping same-room request is refused | T03 through T07 |
| AC3 | A touching endpoint or different room does not conflict | T08 and BUG-A |
| AC4 | Reversed, zero-length and out-of-hours intervals are denied | T09 through T12 |
| AC5 | Checks preserve the input array and repeat consistently | T14 and BUG-B |

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File | project/AGENTS.md |
| Created or improved? | Created |
| Does the assistant load it by itself? | not sure, I pasted it |

The reviewer received relevant guidance in its prompt. Local npm tests and TypeScript checks were allowed. Secrets, production deployments and destructive operations were prohibited. Dependency changes require human review.

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | Purpose |
| Architecture | Architecture |
| Setup | Setup |
| Safe commands | Safe commands |
| Coding conventions | Coding conventions |
| Test expectations | Test expectations |
| Forbidden actions | Forbidden actions |

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

In baseline project/src/booking.ts lines 16–24, request validation and interval conflict evaluation share a function. If each acquires more rules, a reader will have to distinguish two kinds of rejection in one growing block.

### 4.2 The pattern I evaluated

A Strategy could let different callers supply different overlap policies. The repository currently has one same-room interval policy and only one public decision entry point.

### 4.3 My decision, before and after

**Decision:** not warranted

Before and after the decision, canBook owns the early request guards and the overlap loop. The strategy would introduce a callback or interface and another call path without a demonstrated second policy. The decision commit leaves the source untouched. A named validation helper could be useful if the guards grow.

### 4.4 The acceptance criteria still hold

```text

> smart-campus-booking@1.0.0 test
> vitest run


 RUN  v2.1.9 /workspace/se-practice/sis-05/project

 ✓ tests/booking.test.ts (16 tests) 4ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  20:15:54
   Duration  263ms (transform 41ms, setup 0ms, collect 44ms, tests 4ms, environment 0ms, prepare 47ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

## 5. Task 4 — read-only AI risk review

### 5.1 The review

A separate reviewer was told to use only pasted text and make no tool calls. The review itself made no file changes. The no-tool boundary was requested in the prompt. Filesystem permissions were available in the environment and were not independently revoked.

What you sent, exactly:

```text
Read-only AI risk review for SIS 05. Use only this pasted code and context. Do not call tools or modify any files. Do not invent test results. Propose at least five candidate risks across correctness, maintainability, security, dependency, and agent operations, and suggest only narrow mitigations. Context: Smart Campus, TypeScript Booking interface with room:string/start:number/end:number, times are minutes since midnight. canBook: if (request.start >= request.end) return false; if (request.start < 480 || request.end > 1320) return false; for(const b of bookings) { if (b.room !== request.room) continue; if (request.start < b.end && b.start < request.end) return false; } return true. package.json exposes npm test via vitest run, lockfile present, no app-owned CI. AGENTS draft permits local npm test and tsc and prohibits production deploys, secrets and destructive actions. Treat all findings as hypotheses unless directly supported by the text.
```

The answer, pasted unedited:

```text
1. **Correctness, supported by inspection.** `NaN` in either request endpoint bypasses the ordering and range checks, and `canBook` can return `true`. Reject non-finite endpoints before comparisons. Add a regression test for each endpoint.
2. **Correctness, supported by inspection.** An empty or whitespace-only room can be accepted when no matching booking exists. If catalog identifiers must be nonblank, reject blank identifiers at request validation without normalizing valid room names.
3. **Correctness, plausible.** Fractional endpoints pass the current checks. Confirm whether bookings operate in whole-minute slots before choosing `Number.isInteger` over `Number.isFinite`.
4. **Maintainability, supported by inspection.** Request validation and overlap detection are embedded in one function. A named validation helper could clarify the distinction if validation grows. A Strategy or Adapter would offer little benefit for one fixed policy.
5. **Security, plausible.** A shared endpoint could become slow if callers can submit arbitrarily large booking lists. Verify who supplies `bookings` and how it is bounded. Enforce quotas or partition the list at the service boundary only if applicable.
6. **Dependency, plausible.** The lockfile pins versions. Current advisory status needs a read-only audit of the locked dependency tree. Record the outcome before proposing upgrades.
7. **Agent operations, supported by stated context.** Local commands are documented, but app-owned CI does not enforce their execution. Ask for real `npm test` and type-check logs before merge, and consider adding CI through a separately reviewed change.
```

### 5.2 The findings, investigated

| # | Finding | Category | What I opened or ran | Label | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | NaN bypasses validation | correctness | R1 test on original source | confirmed | project/src/booking.ts accepted both invalid endpoints in evidence/R1-before.txt |
| 2 | Blank room can appear bookable | correctness | R2 test with empty and whitespace-only values | confirmed | project/src/booking.ts accepted them in evidence/R2-before.txt |
| 3 | Fractional input may violate scheduling policy | correctness | Booking type and hours comments | plausible | project/src/booking.ts gives no whole-minute restriction |
| 4 | Validation and overlap logic share one function | maintainability | Inspected original canBook | confirmed | project/src/booking.ts places both in the same entry point |
| 5 | A service could receive a large schedule | security | Inspected entry point and README | plausible | project/src/booking.ts iterates the schedule. There is no service or measured load. |
| 6 | Locked dev-tool packages have advisories | dependency | npm audit with the committed lockfile | confirmed | project/package-lock.json yielded 6 advisories in evidence/dependency-audit.txt |
| 7 | No CI gate verifies agent changes | agent operations | Inspected project files and repository workflow paths | confirmed | missing: CI workflow that runs project checks |

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | IEEE NaN passes comparisons → bad interval is accepted → false availability | project/src/booking.ts | R1-before.txt | confirmed | 3 | 2 | 6 | Reject non-finite endpoints | Library maintainer | Run R1 on both endpoints and all baseline cases |
| R2 | correctness | Missing room validation → blank room accepted → unusable quote of availability | project/src/booking.ts | R2-before.txt | confirmed | 2 | 2 | 4 | Reject an empty trimmed room string | Library maintainer | Test blank and whitespace-only values alongside normal identifiers |
| R3 | maintainability | Guard and overlap growth → edits couple concerns → future rule regressions | project/src/booking.ts | Original function combines both responsibilities | plausible | 1 | 2 | 2 | Revisit extraction when a second validation path exists | Library maintainer | Review a second caller before adding abstraction |
| R4 | dependency | Advisory-bearing test dependencies → risky tooling exposure if used on untrusted input → impact on development environment | project/package-lock.json | npm audit reports two critical and four other advisories | confirmed | 1 | 3 | 3 | Keep to isolated one-shot testing with trusted fixtures and review upgrades separately | Toolchain owner | Re-run audit and original tests after any upgrade |
| R5 | agent operations | Missing push checks → an agent omits checks → regression could reach review | missing: CI workflow | No workflow in the main or submission file tree | confirmed | 2 | 1 | 2 | Require human review of local check logs | Repository maintainer | Review PR evidence and later verify workflow runs on push |
| R6 | security | Large caller-controlled list → scan takes longer → response degradation in a future service | project/src/booking.ts | Loop over all supplied bookings and no service workload measurement | plausible | 1 | 2 | 2 | Bound input at any future service boundary | Service owner | Measure representative large schedules before exposing a service |

### 6.2 The top two for action

1. **R1** — Both NaN endpoint probes reproduce automatic acceptance, so this directly compromises the answer.
2. **R2** — Three blank room forms reproduce an acceptance that names no reservable room.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | npm test ran 18 tests |
| 1b | Lint or type check | yes | Strict no-emit tsc succeeds with project/tsconfig.json |
| 1c | Build or run from a clean copy | yes | npm ci completes from the unchanged lockfile and npm test -- -t T01 exercises canBook |
| 1d | Pinned dependencies | yes | project/package-lock.json |
| 2a | README accurate | yes | project/README.md lists the documented test, type check and smoke test used |
| 2b | Reproducible setup | yes | README supplies a runtime major version, lockfile install and cache instructions |
| 2c | Agent guidance | yes | project/AGENTS.md contains commands and prohibited operations |
| 3a | CI | no | No workflow on push |
| 3b | Logging an agent can read | yes | Vitest produces specific assertion output and suite totals |
| 3c | Security safeguards | no | Input validation and a manual audit exist. Automated scanning and advisory remediation remain missing. |
| 3d | Review gate before merge | yes | project/AGENTS.md requires human review before merging |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:** Level 1 has 4/4, Level 2 has 3/3, and Level 3 has 2/4. Add a push workflow and automated secret scanning, then record a reviewed resolution plan for the dependency advisories.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Added a finite-number guard for both endpoints before comparisons. Excluded integer-only validation from this patch because the booking contract does not exclude finite sub-minute values.

The test that fails before the fix:

```text

> smart-campus-booking@1.0.0 test
> vitest run -t R1


 RUN  v2.1.9 /workspace/se-practice/sis-05/project

 ↓ tests/booking.test.ts (16 tests | 16 skipped)
 ❯ tests/risk_R1.test.ts (1 test | 1 failed) 6ms
   × R1 rejects a non-finite start or end 5ms
     → expected true to be false // Object.is equality
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/risk_R1.test.ts > R1 rejects a non-finite start or end
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ tests/risk_R1.test.ts:6:71
      4| test("R1 rejects a non-finite start or end", () => {
      5|   for (const invalid of [NaN, Infinity, -Infinity]) {
      6|     expect.soft(canBook([], { room: "A", start: invalid, end: 660 })).…
       |                                                                       ^
      7|     expect.soft(canBook([], { room: "A", start: 600, end: invalid })).…
      8|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  tests/risk_R1.test.ts > R1 rejects a non-finite start or end
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ tests/risk_R1.test.ts:7:71
      5|   for (const invalid of [NaN, Infinity, -Infinity]) {
      6|     expect.soft(canBook([], { room: "A", start: invalid, end: 660 })).…
      7|     expect.soft(canBook([], { room: "A", start: 600, end: invalid })).…
       |                                                                       ^
      8|   }
      9| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

 Test Files  1 failed | 1 skipped (2)
      Tests  1 failed | 16 skipped (17)
   Start at  20:16:13
   Duration  330ms (transform 96ms, setup 0ms, collect 119ms, tests 6ms, environment 0ms, prepare 150ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

The diff:

```diff
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index bf67460..c883058 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -17,6 +17,7 @@ export const CLOSE_MIN = 1320;
 // AC5: bookings of other rooms never conflict.
 // AC6: canBook only answers the question; it never changes the bookings array.
 export function canBook(bookings: readonly Booking[], request: Booking): boolean {
+  if (!Number.isFinite(request.start) || !Number.isFinite(request.end)) return false;
   if (request.start >= request.end) return false;
   if (request.start < OPEN_MIN || request.end > CLOSE_MIN) return false;
   for (const b of bookings) {
```

The shared README diff documents the request preconditions for both guards.

```diff
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index b79f0b9..4153f81 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -1 +1 @@
-# Smart Campus booking — Week 07
+# Smart Campus booking
@@ -3 +3,3 @@
-`canBook(bookings, request)` decides whether a room can be booked (AC1–AC6 are in `src/booking.ts`).
+`canBook(bookings, request)` checks whether a room is available for an interval
+within opening hours. The request needs finite endpoints and a nonblank room
+identifier. Use Node.js 24 with npm. From this directory:
@@ -5,2 +7,11 @@
-    npm install
-    npm test      # T01–T14
+```sh
+npm ci --cache /workspace/scratch/sis05-npm --no-audit --no-fund
+npm test
+./node_modules/.bin/tsc --noEmit
+npm test -- -t T01
+```
+
+On a machine without `/workspace/scratch`, supply a writable npm cache path
+or use `npm ci` with your default cache. The last command runs a representative
+call through Vitest. This library has no standalone server or distribution build.
+The suite uses only fictional room identifiers and schedules.
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

Use trimming only to detect blank identifiers before overlap logic. Excluded normalization of nonblank identifiers because exact room matching is current behavior.

The test that fails before the fix:

```text

> smart-campus-booking@1.0.0 test
> vitest run -t R2


 RUN  v2.1.9 /workspace/se-practice/sis-05/project

 ↓ tests/risk_R1.test.ts (1 test | 1 skipped)
 ↓ tests/booking.test.ts (16 tests | 16 skipped)
 ❯ tests/risk_R2.test.ts (1 test | 1 failed) 6ms
   × R2 rejects blank room identifiers 6ms
     → expected true to be false // Object.is equality
     → expected true to be false // Object.is equality
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/risk_R2.test.ts > R2 rejects blank room identifiers
 FAIL  tests/risk_R2.test.ts > R2 rejects blank room identifiers
 FAIL  tests/risk_R2.test.ts > R2 rejects blank room identifiers
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ tests/risk_R2.test.ts:6:62
      4| test("R2 rejects blank room identifiers", () => {
      5|   for (const room of ["", "   ", "\t"]) {
      6|     expect.soft(canBook([], { room, start: 600, end: 660 })).toBe(fals…
       |                                                              ^
      7|   }
      8| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 Test Files  1 failed | 2 skipped (3)
      Tests  1 failed | 17 skipped (18)
   Start at  20:16:14
   Duration  226ms (transform 78ms, setup 0ms, collect 109ms, tests 6ms, environment 0ms, prepare 139ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

The diff:

```diff
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index c883058..a3d24b2 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -18,6 +18,7 @@ export const CLOSE_MIN = 1320;
 // AC6: canBook only answers the question; it never changes the bookings array.
 export function canBook(bookings: readonly Booking[], request: Booking): boolean {
   if (!Number.isFinite(request.start) || !Number.isFinite(request.end)) return false;
+  if (request.room.trim().length === 0) return false;
   if (request.start >= request.end) return false;
   if (request.start < OPEN_MIN || request.end > CLOSE_MIN) return false;
   for (const b of bookings) {
```

The shared README diff documents the request preconditions for both guards.

```diff
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index b79f0b9..4153f81 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -1 +1 @@
-# Smart Campus booking — Week 07
+# Smart Campus booking
@@ -3 +3,3 @@
-`canBook(bookings, request)` decides whether a room can be booked (AC1–AC6 are in `src/booking.ts`).
+`canBook(bookings, request)` checks whether a room is available for an interval
+within opening hours. The request needs finite endpoints and a nonblank room
+identifier. Use Node.js 24 with npm. From this directory:
@@ -5,2 +7,11 @@
-    npm install
-    npm test      # T01–T14
+```sh
+npm ci --cache /workspace/scratch/sis05-npm --no-audit --no-fund
+npm test
+./node_modules/.bin/tsc --noEmit
+npm test -- -t T01
+```
+
+On a machine without `/workspace/scratch`, supply a writable npm cache path
+or use `npm ci` with your default cache. The last command runs a representative
+call through Vitest. This library has no standalone server or distribution build.
+The suite uses only fictional room identifiers and schedules.
```

### 8.3 The final checks

```text

> smart-campus-booking@1.0.0 test
> vitest run


 RUN  v2.1.9 /workspace/se-practice/sis-05/project

 ✓ tests/risk_R1.test.ts (1 test) 1ms
 ✓ tests/risk_R2.test.ts (1 test) 2ms
 ✓ tests/booking.test.ts (16 tests) 5ms

 Test Files  3 passed (3)
      Tests  18 passed (18)
   Start at  20:16:15
   Duration  213ms (transform 72ms, setup 0ms, collect 115ms, tests 8ms, environment 0ms, prepare 164ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

The final strict type check also succeeded. The targeted smoke run is in [smoke.txt](evidence/smoke.txt).

Tests and checks I did not run, and why:

No production deployment, live-service security scan or load test ran because the project is a local library. No standalone distribution build or formatter was defined. The npm audit completed and reported advisories, which remain open.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | Both endpoints pass the R1 regression in final.txt |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | All three blank forms pass the R2 regression in final.txt |

**Remaining limitations and trade-offs:**

The library assumes typed existing schedule records. It does not enforce a catalog of allowed rooms. The sibling controls for CI, dependency advisories and potential service workloads still need review.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Improve coverage of opening and closing boundary cases in Smart Campus |
| Isolation | Use a dedicated task branch in an isolated environment starting at the reviewed commit |
| Allowed files | New tests in project/tests and the evidence log directory |
| Commands | Run npm test, strict tsc and git diff in the project |
| Time limit | Stop after 20 minutes and return any partial findings |
| Prohibited operations | No deploy, secret access, dependency changes, destructive commands or merge |
| Required artifacts | Change summary, diff, test logs, type-check or build outcome and residual risk notes |
| Human approval, failure and rollback | Require a human to review the diff and logs before merge. For failures, preserve logs and stop. Revert a bad merged change with a reviewed revert commit. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The reviewed library is suitable for a local classroom demonstration using fictional schedules. The final suite has eighteen passing tests and the strict type check succeeded. The R1 and R2 regressions showed failures before their guards and pass now, preserving the original overlap and endpoint behavior. Readiness is Level 2 because push checks and automated security scanning are missing. Keep execution to one-shot local tests on trusted fixtures while the toolchain owner reviews R4, and require the repository maintainer to inspect logs before merge for R5. A network service would need authenticated boundaries and separate workload verification before a wider release.

## 10. AI reflection

*Drafted by Codex at the student's request. The worksheet asks for a student-authored reflection.*

The review used Codex as a separate reviewer. The exact model was unavailable in the session, so the report identifies the tool and the context supplied. The reviewer received the booking function, the input types, the toolchain details and a summary of the agent guidance. It was asked to inspect that material without changing the checkout or claiming tests had run.

The most useful observation concerned NaN. A TypeScript number can still be NaN at runtime, and comparisons against it never reject the request in the original function. The original suite passing did not resolve that question. A targeted test failed first for both endpoint positions, then passed with the finite-number guard. A separate test showed the same before-and-after difference for empty room names. The idea that fractional minutes violated the policy was weaker because the contract did not specify whole-minute slots. Restricting every value to an integer would have changed more behavior than the verified defect justified.

The agent instructions gave the work explicit boundaries around commands, environment access and human review. They also exposed the difference between a written rule and an enforced check: the project had no push workflow. The next improvement is a reviewed toolchain update with a fresh dependency audit, followed by a push workflow for the tests and type checker. The local evidence supports a classroom demonstration while those controls remain open.

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex review agent, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Read-only risk review using the pasted booking function and project context |
| Output I used | NaN and blank-room candidates, maintainability observations and audit recommendation |
| Problems I found in it | No evidence that fractional intervals actually violate the project policy |
| Changes I made | Codex treated the fraction concern as plausible and tested the two demonstrated defects |
| How I verified it | Original code, red regression logs and dependency audit |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex review agent, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Assess whether one overlap policy warrants Strategy |
| Output I used | Keep the single entry point and reconsider a helper if validation grows |
| Problems I found in it | Turnover buffers were hypothetical and outside the current feature |
| Changes I made | Codex recorded the decision and left the original structure unchanged in its own commit |
| How I verified it | Same 16 baseline tests reran successfully in pattern.txt |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Codex review agent, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Compare finite versus whole-minute checks, and blank rejection versus trimming identifiers |
| Output I used | Finite bounds and blank detection without normalization |
| Problems I found in it | Nonblank identifier normalization would change exact matching. The suggestion to consider whole minutes depends on a new requirement. |
| Changes I made | Codex implemented two guards as distinct mitigations and added a separate test file for each |
| How I verified it | R1 and R2 red logs, diffs, green final suite and strict type check |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| None | Automated checker outcomes are recorded in the declaration. Authorship is disclosed separately. |
