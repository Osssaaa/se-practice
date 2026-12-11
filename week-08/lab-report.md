# Practice #08 — Fix and Improve a Buggy Codebase

**Student:** Ospanali Nurtayev · 24B031938 · **Branch / folder:** `week-08` · **AI level:** D (see `AI_USAGE.md`)

> **Read this first: how this lab was made.** Claude did all the setup, tests, patches, chat runs and the first draft of this report. `AI_USAGE.md` says so in full. The course templates (`Week_08.zip`) and my real Week 07 project were not available in the session where this was built, so the Week 07 app and suite (T01–T14) and the "provided" buggy `canBook` in `buggy/booking.ts` are a **reconstruction**. They were written to match the handout: BUG-A is touching endpoints counted as a conflict, BUG-B is the function changing the original array. If the official `buggy/booking.ts` differs, this lab has to be re-run against it. The official `tests/check_debugging.py` was not available, so I did not run it (see §10).

---

## 1. Setup

```bash
git checkout -b week-08
mkdir week-08 && git checkout week-07 -- week-07/app && git mv week-07/app week-08/app
cd week-08/app && npm install && npm test
```

Stack: TypeScript, Vitest 2.1.9, Node 22. Times are minutes since midnight. The acceptance criteria are written as comments above `canBook`:

| AC | Rule |
|---|---|
| AC1 | start must be before end |
| AC2 | the request lies inside opening hours, 08:00–22:00 (480–1320) |
| AC3 | a request that overlaps a booking of the same room is refused |
| AC4 | touching endpoints are **not** a conflict |
| AC5 | other rooms never conflict |
| AC6 | `canBook` never changes the `bookings` array |

Fixture used by the tests: room A is booked 540–600 and 780–840, room B is booked 540–660.

## 2. Reproduction

### 2.1 Baseline: Week 07 suite on the Week 07 code
**14/14 passed.** Raw output: `evidence/run-1-baseline.txt`.

![baseline](evidence/run-1-baseline.png)

### 2.2 After pasting the provided `canBook`, unchanged
**13 passed, 1 failed (T14).** Raw output: `evidence/run-2-buggy.txt`. Commit `742a082`.

![buggy](evidence/run-2-buggy.png)

The Week 07 suite caught **only one symptom**. BUG-A does not show at all, because no Week 07 test asks for a slot that touches an existing booking. BUG-B shows only indirectly, through T14.

### 2.3 Regression tests: both fail on the buggy code
I added two tests, BUG-A and BUG-B, in commit `de16e94`, without touching `canBook`:

```ts
it("BUG-A touching endpoints are not a conflict (10:00–11:00 after 09:00–10:00)", () => {
  expect(canBook(fixture(), { room: "A", start: 600, end: 660 })).toBe(true);
});
it("BUG-B canBook does not change the bookings array (available request 660–720)", () => {
  const bookings = fixture();
  const copy = structuredClone(bookings);
  expect(canBook(bookings, { room: "A", start: 660, end: 720 })).toBe(true);
  expect(bookings).toEqual(copy);
});
```

Result: **3 failed / 13 passed (16)**. BUG-A fails with `expected false to be true`. BUG-B fails with `expected [ …(4) ] to deeply equal [ …(3) ]`, the array gained `{A, 660, 720}`. Raw output: `evidence/run-3-regression-red.txt`.

![red](evidence/run-3-regression-red.png)

**One bug hid another.** My first BUG-B test used 720–780, as in the handout's example. In this fixture, 720–780 *touches* the 780–840 booking. BUG-A therefore returned `false` before the `push` line ever ran, and the test failed on `.toBe(true)` and not on the array comparison. That is the wrong reason. Raw output: `evidence/run-3a-bugB-test-wrong-reason.txt`. I changed the request to 660–720, which touches nothing (600 < 660 and 720 < 780). After that change the test failed on the array diff, which is the right reason.

## 3. Hypotheses (before asking any AI)

> ✏️ **DRAFT — reread, change into your own words, and keep only what you agree with.**

| Failure | My hypothesis | How I checked |
|---|---|---|
| T14 (2nd call returns `false`) | Something from the 1st call stays behind. Since the function takes the array, it probably writes the accepted request into it, and the 2nd call then conflicts with its own copy. | Line 69 passes and line 70 fails, so the answer changes between calls with identical input. Only state can do that. |
| BUG-A (600–660 refused) | The overlap test uses `<=`, so `600 <= 600` makes touching count as overlap. Bookings are treated as closed intervals `[s,e]`, where they should be half-open `[s,e)`. | Traced by hand: `600<=600 && 540<=660` is `true`, so the function returns `false`. |
| BUG-B (array 3 → 4) | Same cause as T14: `(bookings as Booking[]).push(request)`. The `as` cast silences the `readonly` type. | The extra element in the diff is exactly the request. |
| BUG-B first draft (720–780) | It did not reach the push. It was refused first, because it touches 780–840, which is BUG-A. | Moving the request to 660–720 changed the failure message to the array diff. |

## 4. The skill

`skills/bug-detector/SKILL.md` was typed exactly as in the handout and zipped as `bug-detector.zip`, which contains `bug-detector/SKILL.md`. The zipped file is byte-identical to the committed one (checked with `cmp` and by `tools/self_check.py`).

**Installation: prompt-only simulation, declared.** The skill was **not** installed through an assistant's skill-upload UI, so there is **no `evidence/install.png`**. I did not fake one. In its place, the second chat ran in a fresh session with the exact text of SKILL.md pre-loaded as "installed and enabled". The setup is described in `chats/simulation-setup.md`.

> If you install the zip yourself in ChatGPT or Claude, add the screenshot as `evidence/install.png` and change this section to say so.

## 5. Diagnosis without the skill

Fresh session, no skill. The input, verbatim: `chats/input-without-skill.md`. It starts with *"Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code."*, followed by AC1–AC6, the failing output and the code.
Output, verbatim: `chats/output-without-skill.md`.

Summary: it found **two defects**. The `push` breaks AC6 and explains both BUG-B and T14, including why line 70 fails and line 69 does not. The `<=` breaks AC4 and explains BUG-A, and it also noted that 480–540 would be refused. It proposed a two-line patch as a diff and 8 regression tests, including a frozen-array test and one-minute-overlap boundary tests.

## 6. Diagnosis with the skill

Fresh session, skill on (simulated). The input is identical except for the first line: *"Use the bug-detector skill to diagnose the failed room-booking test."* The two inputs are **98.0 % similar** (difflib).
Output, verbatim: `chats/output-with-skill.md`.

Summary: the same two defects, D1 (`<=`, AC4, BUG-A) and D2 (`push`, AC6, BUG-B and T14). The output followed the skill's structure: defect, evidence, root cause, fix, test. It had an explicit **confirmed vs hypotheses** section with 3 hypotheses, and its regression tests came as a table of input and expected result. It also stated that fixing D1 alone would not fix T14.

## 7. Comparison — each claim judged against the code

How each claim was checked: I re-ran the claim as a test against the buggy commit `de16e94` or the fixed code, or traced the code by hand. The probe tests are listed in the "How checked" column; they were run once and are not committed.

| # | Claim | Chat | Verdict vs code | How checked |
|---|---|---|---|---|
| 1 | Two defects cause all 3 failures | both | ✅ correct | After both fixes: 16/16 |
| 2 | `<=` makes touching a conflict (AC4) | both | ✅ correct | BUG-A red → green after only `<=`→`<` (`78a54fe`) |
| 3 | `push` mutates input (AC6), causes BUG-B **and** T14 | both | ✅ correct | After fix A, T14 and BUG-B are still red (`run-4-after-fix-A.txt`), then green after removing `push` |
| 4 | Fixing D1 alone does **not** fix T14 | with skill | ✅ correct | `run-4-after-fix-A.txt`: T14 is still × |
| 5 | Buggy code also refuses 480–540 (touching before) | without | ✅ correct | Probe on buggy code: returns `false` |
| 6 | Minimal patch = 2 lines | both | ✅ correct | `canBook` diff vs provided: 1 line changed and 1 line deleted |
| 7 | One-minute overlaps 599–660 and 700–781 must still be refused | both | ✅ correct | Probe on fixed code: `false` and `false` |
| 8 | 600–780 (fills the gap) and 720–780 (touching) are allowed | both | ✅ correct | Probe on fixed code: `true` |
| 9 | Frozen array: no throw after fix | both | ✅ correct | Probe on fixed code |
| 10 | Removing the cast lets `readonly` catch mutation at compile time | without | ✅ correct | Without `as Booking[]`, `bookings.push` is a TS error on `readonly Booking[]` |
| 11 | Hypothesis: some passing tests may share one array or depend on order | with skill | ❌ **refuted** | Every test calls `fixture()` fresh, and `vitest --sequence.shuffle` passes 16/16. The hypothesis was a reasonable thing to check, but it is wrong for this code. |
| 12 | Hypothesis: callers may rely on the push to save bookings | with skill | ➖ not applicable | `canBook` has no other callers in this project (`grep`). In a real app this check would matter. |
| 13 | Suggests a new `addBooking` returning a new array | with skill | ➖ out of scope | Not needed for the fix. Adding it would break the "one minimal change" rule. |
| 14 | T14's root cause is the push, not timing or randomness | both | ✅ correct | The code is deterministic. Only state can change the answer between calls. |

**Judgement.** Both chats reached the same, correct root causes and the same minimal 2-line patch, so on this input the skill did **not** change *what* was found. It changed *how the answer was organised*. The with-skill answer separated confirmed defects from hypotheses (skill step 4), and it was the only one to make the testable prediction in row 4. It also produced the only wrong statement in either answer, hypothesis 11, but it was labelled as a hypothesis, so nobody would act on it unchecked. The plain answer gave ready-to-paste test code; the skill answer gave a table I would still have to turn into code.

**A real limitation of this comparison.** The failing test names already contain the words "BUG-A touching endpoints" and "BUG-B … does not change the bookings array", and the AC list states AC4 and AC6. **The input largely gives the answer away**, so any competent model finds both bugs with or without a skill. Other limits: this was one run per condition with the same underlying model, and the "installed" skill was a simulation. Run on an input with neutral test names, or with only T14's failure, the comparison would say more about the skill.

## 8. Repair

One minimal change per bug, each in its own commit, each **after** its failing test (`de16e94`).

**BUG-A**, commit `78a54fe`:
```diff
-    if (request.start <= b.end && b.start <= request.end) return false;
+    if (request.start < b.end && b.start < request.end) return false;
```
Run: BUG-A ✓; T14 × and BUG-B × remain, as expected (`evidence/run-4-after-fix-A.txt`).

![after A](evidence/run-4-after-fix-A.png)

**BUG-B**, commit `379e9f5`:
```diff
-  (bookings as Booking[]).push(request);
```
Run: **16/16 passed**. `tsc` is clean, and the suite also passes with `--sequence.shuffle` (`evidence/run-5-final.txt`).

![final](evidence/run-5-final.png)

`canBook` now differs from the provided version in **2 lines**, inside the 1–4 limit. T01–T14 are unchanged and BUG-A and BUG-B are present. `python3 tools/self_check.py` reports **47/47** checks passing.

I did not add the chats' extra tests, such as the frozen array and one-minute overlaps, to the suite. I verified them as probes, but the lab asks for the two regression tests and a minimal change.

## 9. Reflection

> ✏️ **DRAFT — this section must be your own. Rewrite it; don't submit this text as is.**

- The Week 07 suite was green yet missed BUG-A completely. It never tested a boundary of the overlap rule. Green tests only mean the cases I thought of pass.
- Writing the BUG-B test taught more than fixing it. My first test failed, but for the wrong reason, because BUG-A blocked the path to the `push`. From now on I read *why* a test fails, not just that it fails.
- The skill mostly gave structure: confirmed vs hypothesis, and one table. It did not add insight here, because the input already named the bugs.
- The `as Booking[]` cast is the real smell. It is what let BUG-B compile at all.

## 10. Honesty and evidence

> ✏️ **DRAFT — confirm each line is true for you, then rewrite in your own words.**

- **AI did the work.** Claude did the setup, tests, patches, chat runs, evidence images and the first draft of this report; see `AI_USAGE.md`. I reviewed the patch and the report.
- **Reconstructed sources.** The Week 07 app and suite and the buggy `canBook` are reconstructed, not taken from `Week_08.zip`.
- **No install screenshot.** The skill was **not** installed in an assistant UI. The prompt-only simulation was used and is declared in §4.
- **Rendered images.** The images in `evidence/*.png` are **rendered from the raw test logs** (`evidence/*.txt`) by a script, not screen captures. Their text is the real output; the window frame is cosmetic.
- **Official checkers not run.** **NOT RUN:** `tests/check_debugging.py` (31 checks) and `tests/validate_submission.py`. They ship in `Week_08.zip`, which was not available. The substitute, `tools/self_check.py`, checks the rules the handout lists and passes 47/47.
- **One recorded-input correction.** The chat inputs were first saved in a longer form than what was actually sent. The files were corrected to the exact text sent before anything was committed.
