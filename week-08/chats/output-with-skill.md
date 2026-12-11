<!-- Chat 2 — WITH skill (prompt-only simulation: SKILL.md text pre-loaded as the session's enabled skill).
     Fresh session (no shared context), Claude, 2026-12-11.
     Input: chats/input-with-skill.md, verbatim. Output below, verbatim. -->

I applied the bug-detector skill without running anything. The three failures come from **two defects** in `canBook`. The diagnosis follows from tracing the code by hand with the given fixture.

## Summary

| # | Defect | Breaks AC | Failing tests |
|---|--------|-----------|---------------|
| D1 | The overlap check counts touching endpoints as a conflict | AC4 | BUG-A |
| D2 | `canBook` adds the request to the `bookings` array | AC6 | BUG-B, T14 |

---

## D1: Touching endpoints are treated as a conflict

**Defect:** Asking for room A at 600–660, right after the existing 540–600 booking, is refused.

**Evidence (traced by hand):** For request `{A, 600, 660}` against `b = {A, 540, 600}`:
- `request.start <= b.end`: `600 <= 600` is **true**
- `b.start <= request.end`: `540 <= 660` is **true**
- So it returns `false`, but the test expects `true` (test file line 77).

**Root cause:** This line in `app/src/booking.ts` uses `<=`:
```ts
if (request.start <= b.end && b.start <= request.end) return false;
```
That treats each booking as a closed interval `[start, end]`. AC4 needs half-open intervals `[start, end)`, so the comparison must be strict.

**Minimal fix (not applied):**
```ts
if (request.start < b.end && b.start < request.end) return false;
```

---

## D2: `canBook` changes the bookings array

**Defect:** A successful check appends the request to `bookings`, so the array goes from 3 items to 4.

**Evidence:**
- **BUG-B:** After `canBook(bookings, {A, 660, 720})`, the array has gained `{ start: 660, end: 720, room: "A" }`. This is the exact `+` line in the diff.
- **T14:** The first call returns `true` and pushes `{A, 900, 960}`. The second call then compares the request with its own copy. Since 900 < 960 and 900 < 960, it reports a conflict and returns `false`, so line 70 fails.

**Root cause:** This line in `app/src/booking.ts`:
```ts
(bookings as Booking[]).push(request);
```
The cast removes the `readonly` guarantee, so the type checker can't catch the change to the array.

**Minimal fix (not applied):** Delete that line, so the function ends with `return true;`. If code elsewhere needs to save a booking, it should call a separate function such as `addBooking(bookings, request)`. That function should run `canBook` first and then return a new array.

**Note:** T14 is a symptom of D2, not a separate bug. Fixing only D1 would **not** fix T14, because the request would still overlap its own copy with strict comparisons.

---

## Confirmed vs. hypotheses

**Confirmed** from the code and the test output:
- D1 causes BUG-A.
- D2 causes BUG-B and T14.

**Hypotheses** to check before or while fixing:
1. **Some code may rely on the push.** UI or service code might expect `canBook` to save the booking. Search for every place `canBook` is called before removing the push, or those callers will silently stop saving bookings.
2. **Some passing tests may depend on test order.** If any of the 13 passing tests share one `bookings` array instead of calling `fixture()` each time, earlier calls may have added entries. Those tests could be passing or failing for the wrong reason. Re-run the suite in shuffled order (for example `vitest --sequence.shuffle`) after the fix.
3. **The opening-hours check looks correct.** Requests from exactly 480 to exactly 1320 are accepted, and `start >= end` is rejected. That matches AC1 and AC2 and is unrelated to these failures.

---

## Regression tests (fixture: A 540–600 and 780–840, B 540–660)

| Test | Input | Expected |
|------|-------|----------|
| Touching after an existing booking (AC4) | `{A, 600, 660}` | `true` |
| Touching before an existing booking (AC4) | `{A, 720, 780}` | `true` |
| Filling the gap exactly, touching on both sides (AC4) | `{A, 600, 780}` | `true` |
| Overlapping by one minute (AC3) | `{A, 599, 660}` | `false` |
| Starting one minute too early (AC3) | `{A, 720, 781}` | `false` |
| Entirely inside an existing booking (AC3) | `{A, 550, 590}` | `false` |
| Same time as a room B booking (AC5) | `{A, 600, 660}` while B holds 540–660 | `true` |
| Array not changed, using a deep copy (AC6) | `{A, 660, 720}`, then `expect(bookings).toEqual(copy)` | passes, length still 3 |
| Array not changed, using a frozen array (AC6) | `canBook(Object.freeze(fixture()), {A, 660, 720})` | returns `true` and does not throw |
| Same answer every time (T14) | Call `{A, 900, 960}` three times | `true` each time |

After both fixes, I expect all 16 tests to pass: BUG-A from the D1 fix, and BUG-B and T14 from the D2 fix.
