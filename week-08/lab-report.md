# Week 08 — Lab report

**Name:** Ospanali Nurtayev
**Group:** 16-19
**Date:** 2026-12-12

Codex prepared this revision using the official Week 08 archive. The hypotheses, comparison and conclusion are AI-authored and disclosed for student review.

## 1. Setup

| Item | Value |
| --- | --- |
| Assistant I debugged with | OpenAI Codex |
| Exact model | not displayed |
| Where the skill was installed | Prompt-only simulation with two fresh Codex agents |
| Where I ran the tests | Codex Cloud Linux |
| Vitest version | 3.2.7 |
| Language | ts |

## 2. Task 1 — baseline, buggy code, failing tests

### 2.1 My Week 07 suite on my own code

The repository's previous Week 08 submission already described its Week 07 baseline as reconstructed. This rerun adapted those coverage topics to the official one-room contract and added the missing blocked, 121-minute and midnight cases. The original Week 07 project was unavailable. Baseline commit: `85b4ee3`.

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-08/app

 ✓ src/booking.test.ts (17 tests) 3ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  13:58:44
   Duration  164ms (transform 28ms, setup 0ms, collect 27ms, tests 3ms, environment 0ms, prepare 39ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 2.2 The same suite on the provided canBook

Commit `e370d05` copied the exact function from the supplied TypeScript file. T14 detects mutation because the first successful check inserts the same interval that the second check then rejects.

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-08/app

 ❯ src/booking.test.ts (17 tests | 1 failed) 6ms
   ✓ T01 free interval 1ms
   ✓ T02 free interval between bookings 0ms
   ✓ T03 identical booking conflicts 0ms
   ✓ T04 overlap at start conflicts 0ms
   ✓ T05 overlap at end conflicts 0ms
   ✓ T06 enclosed request conflicts 0ms
   ✓ T07 enclosing request conflicts 0ms
   ✓ T08 a separate schedule can be free 0ms
   ✓ T09 equal endpoints are invalid 0ms
   ✓ T10 reversed endpoints are invalid 0ms
   ✓ T11 start in the past is invalid 0ms
   ✓ T12 end after midnight is invalid 0ms
   ✓ T13 exactly 120 minutes is valid 0ms
   × T14 availability is repeatable 4ms
     → expected false to be true // Object.is equality
   ✓ Blocked room is unavailable 0ms
   ✓ 121 minutes is too long 0ms
   ✓ An interval may end at midnight 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T14 availability is repeatable
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:23:25
     21|   const slot = { ...request(), bookings: [] };
     22|   expect(canBook(slot)).toBe(true);
     23|   expect(canBook(slot)).toBe(true);
       |                         ^
     24| });
     25| test('Blocked room is unavailable', () => expect(canBook({ ...request(…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  13:58:45
   Duration  156ms (transform 27ms, setup 0ms, collect 26ms, tests 6ms, environment 0ms, prepare 38ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 2.3 One failing test per bug

Commit `4d9d151` adds a touching request for BUG-A and a separate, free interval with a before-call snapshot for BUG-B. The first can fail before the mutation, and the second reaches it.

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-08/app

 ❯ src/booking.test.ts (19 tests | 3 failed) 12ms
   ✓ T01 free interval 1ms
   ✓ T02 free interval between bookings 0ms
   ✓ T03 identical booking conflicts 0ms
   ✓ T04 overlap at start conflicts 0ms
   ✓ T05 overlap at end conflicts 0ms
   ✓ T06 enclosed request conflicts 0ms
   ✓ T07 enclosing request conflicts 0ms
   ✓ T08 a separate schedule can be free 0ms
   ✓ T09 equal endpoints are invalid 0ms
   ✓ T10 reversed endpoints are invalid 0ms
   ✓ T11 start in the past is invalid 0ms
   ✓ T12 end after midnight is invalid 0ms
   ✓ T13 exactly 120 minutes is valid 0ms
   × T14 availability is repeatable 7ms
     → expected false to be true // Object.is equality
   ✓ Blocked room is unavailable 0ms
   ✓ 121 minutes is too long 0ms
   ✓ An interval may end at midnight 0ms
   × BUG-A touching a booking remains available 0ms
     → expected false to be true // Object.is equality
   × BUG-B available probe preserves bookings 2ms
     → expected [ { start: 600, end: 630 }, …(1) ] to deeply equal [ { start: 600, end: 630 } ]

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T14 availability is repeatable
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:23:25
     21|   const slot = { ...request(), bookings: [] };
     22|   expect(canBook(slot)).toBe(true);
     23|   expect(canBook(slot)).toBe(true);
       |                         ^
     24| });
     25| test('Blocked room is unavailable', () => expect(canBook({ ...request(…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  src/booking.test.ts > BUG-A touching a booking remains available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:30:59
     28| 
     29| test('BUG-A touching a booking remains available', () => {
     30|   expect(canBook({ ...request(), bookings: [existing] })).toBe(true);
       |                                                           ^
     31| });
     32| test('BUG-B available probe preserves bookings', () => {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  src/booking.test.ts > BUG-B available probe preserves bookings
AssertionError: expected [ { start: 600, end: 630 }, …(1) ] to deeply equal [ { start: 600, end: 630 } ]

- Expected
+ Received

  [
    {
      "end": 630,
      "start": 600,
    },
+   {
+     "end": 720,
+     "start": 660,
+   },
  ]

 ❯ src/booking.test.ts:36:20
     34|   const copy = structuredClone(bookings);
     35|   expect(canBook({ ...request(), bookings })).toBe(true);
     36|   expect(bookings).toEqual(copy);
       |                    ^
     37| });
     38| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 16 passed (19)
   Start at  13:58:45
   Duration  187ms (transform 31ms, setup 0ms, collect 34ms, tests 12ms, environment 0ms, prepare 45ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

## 3. Defect log

| Defect | Test ID | Input | Expected | Actual | Suspected cause |
| --- | --- | --- | --- | --- | --- |
| BUG-A | BUG-A touching a booking remains available | Existing 600–660, request 660–720, now 540 | Available | Unavailable | Inclusive endpoints in the overlap comparison count equality as a conflict. |
| BUG-B | BUG-B available probe preserves bookings | Existing 600–630, request 660–720, now 540 | Available, unchanged schedule | Available with an extra booking in the caller's array | bookings.push runs on the success path and changes the original array. |

## 4. Tasks 2–3 — the skill

| Check | yes / no |
| --- | --- |
| File is plain UTF-8 and named SKILL.md | yes |
| YAML delimiters are exactly three hyphens | yes |
| Name and description identify the skill and its use | yes |
| Full skill file contains no private data or secrets | yes |

```text
Archive:  skills/bug-detector.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
      572  2026-12-11 12:14   bug-detector/SKILL.md
---------                     -------
      572                     1 file
```

The skill procedure was used through a prompt-only simulation. The platform did not install a skill. [install.png](evidence/install.png) is a browser capture of the saved simulation transcript, including the wrapper and the agent response.

## 5. Task 4 — without the skill

```text
Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code.

Context: AC1 future valid interval, AC2 at most 120 minutes, AC3 reject blocked, AC4 touching is allowed and overlap is not, AC5 preserve bookings, AC6 clear responsive feedback. Valid coordinates now=540, start=660, end=720. Observed BUG-A: expected false to be true with bookings [{start:600,end:660}]. Observed BUG-B: availability is true with bookings [{start:600,end:630}], but array comparison fails because {start:660,end:720} was appended. Relevant code after AC1–AC3 checks: for (const b of bookings) { if (start <= b.end && end >= b.start) return false; } bookings.push({ start, end }); return true. Work from the supplied excerpt only.
```

Excerpt from the unchanged answer. The full transcript is in [chats/output-without-skill.md](chats/output-without-skill.md).

```text
Two independent defects explain the failures. The overlap check uses inclusive comparisons, so it rejects intervals that touch at an endpoint. The availability check also appends successful requests to the input array, which violates AC5.

Use strict overlap comparisons and remove the append. Keep the AC1–AC3 checks in place.

[…]
```

## 6. Task 5 — with the skill

The [simulation wrapper](chats/simulation-setup.md) preceded the input below. The user questions are different and the supplied diagnostic context is identical.

```text
Use the bug-detector skill to diagnose the failed room-booking test.

Context: AC1 future valid interval, AC2 at most 120 minutes, AC3 reject blocked, AC4 touching is allowed and overlap is not, AC5 preserve bookings, AC6 clear responsive feedback. Valid coordinates now=540, start=660, end=720. Observed BUG-A: expected false to be true with bookings [{start:600,end:660}]. Observed BUG-B: availability is true with bookings [{start:600,end:630}], but array comparison fails because {start:660,end:720} was appended. Relevant code after AC1–AC3 checks: for (const b of bookings) { if (start <= b.end && end >= b.start) return false; } bookings.push({ start, end }); return true. Work from the supplied excerpt only.
```

```text
| Defect | Evidence | Root cause | Fix | Regression test |
|---|---|---|---|---|
| BUG-A · AC4 rejects a touching booking | With `now = 540`, an existing booking of `600–660`, and a request for `660–720`, the function returns `false`. AC4 expects `true`. | The overlap check uses `<=` and `>=`, so equality at an endpoint counts as overlap. | Use `start < b.end && end > b.start`. | With the same booking and request, expect `true`. With a request for `659–720`, expect `false`. |
| BUG-B · AC5 mutates the bookings array | With an existing booking of `600–630` and a request for `660–720`, the function returns `true` and appends `{ start: 660, end: 720 }`. | `bookings.push({ start, end })` mutates the caller’s array on the success path. | Remove the `push` from the availability check and keep `return true`. | Expect `true` and verify the original array still equals `[{ start: 600, end: 630 }]`. |

Both defects follow directly from the supplied excerpt. No code was edited.
```

The environment did not show an installed skill invocation. This was a simulated procedure.

## 7. Comparison — judged against the actual code

| Criterion | No skill | With skill |
| --- | --- | --- |
| Correct root cause | Both causes match the source and before-fix observations. | Both causes match the source and are tied explicitly to AC4 and AC5. |
| Reproducible test | Gives concrete touching, free and overlapping intervals. | Pairs each reproduced input with the expected result and checks array equality separately. |
| Minimal proposed patch | Logic is minimal. The example renames the loop variable, which the patch keeps unchanged. | Directly replaces the two operators and removes the append. |
| Unsupported claims | Makes no test execution claim and identifies AC6 as requiring UI evidence. | Makes no test execution claim. The rejection and mutation follow from inspection and the red runs. |
| Clarity of explanation | Short narrative and a boundary table. | The defect-to-test table links each fact to an independent regression. |

Both found BUG-A and BUG-B. The skill procedure made the findings easier to compare, with no demonstrated correctness difference in this pair of sessions.

## 8. Task 6 — repair and regression

### 8.1 The BUG-A patch

```text
diff --git a/week-08/app/src/booking.ts b/week-08/app/src/booking.ts
index d0032d1..738d90f 100644
--- a/week-08/app/src/booking.ts
+++ b/week-08/app/src/booking.ts
@@ -10,7 +10,7 @@ export function canBook({ start, end, now, blocked, bookings }: {
   if (end - start > 120) return false;
   if (blocked) return false;
   for (const b of bookings) {
-    if (start <= b.end && end >= b.start) return false;
+    if (start < b.end && end > b.start) return false;
   }
   // keep the room's list current with the slot that was just found free
   bookings.push({ start, end });
```

The targeted regression passed. The complete suite still had failures in T14 and BUG-B, so the first patch did not mask the second bug.

```text

> smart-campus-availability@0.0.0 test
> vitest run -t BUG-A


 RUN  v3.2.7 /workspace/se-practice/week-08/app

 ✓ src/booking.test.ts (19 tests | 18 skipped) 1ms

 Test Files  1 passed (1)
      Tests  1 passed | 18 skipped (19)
   Start at  13:59:21
   Duration  235ms (transform 37ms, setup 0ms, collect 37ms, tests 1ms, environment 0ms, prepare 50ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 8.2 The BUG-B patch and the final run

```text
diff --git a/week-08/app/src/booking.ts b/week-08/app/src/booking.ts
index 738d90f..29f12b5 100644
--- a/week-08/app/src/booking.ts
+++ b/week-08/app/src/booking.ts
@@ -12,7 +12,5 @@ export function canBook({ start, end, now, blocked, bookings }: {
   for (const b of bookings) {
     if (start < b.end && end > b.start) return false;
   }
-  // keep the room's list current with the slot that was just found free
-  bookings.push({ start, end });
   return true;
 }
```

Removed the mutating statement and its misleading comment. The targeted BUG-B test passed. The following full suite then ran with all tests enabled.

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-08/app

 ✓ src/booking.test.ts (19 tests) 3ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  13:59:22
   Duration  157ms (transform 28ms, setup 0ms, collect 26ms, tests 3ms, environment 0ms, prepare 39ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

The TypeScript and Vite build passed. Chromium confirmed available and blocked feedback, including a 393 px phone viewport. See [official-build.txt](evidence/official-build.txt) and [official-browser.txt](evidence/official-browser.txt).

## 9. What still fails, and what AI-assisted debugging cannot do

### 9.1 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| None | Official automated checks are recorded in submission.yml. The original Week 07 project remains unavailable. |

### 9.2 One limitation of AI-assisted debugging

Both assistants reached the right diagnosis from excerpts that already showed the suspect code and failures. That comparison does not measure whether the skill would help an agent independently locate those lines in a larger repository or discover a new defect without hints.

## 10. Conclusion (80–150 words)

The simulated skill made the diagnosis easier to review because its evidence table paired the endpoint conflict and the mutation with separate checks. It did not change which defects were found, and the plain answer also proposed a valid minimal repair. The tests show that the touching request changes from unavailable to available after the first edit, while the independently available request keeps changing its input array until the second edit. The final run shows that all nineteen cases pass, and the browser check confirms the tested feedback path at one phone width. Neither result establishes that a skill was installed or that the same workflow would diagnose an undisclosed defect in a different project.
