<!-- Chat 1 — WITHOUT skill. Fresh session (no shared context), Claude, 2026-12-11.
     Input: chats/input-without-skill.md, verbatim. Output below, verbatim. -->

## Root cause

There are **two separate defects** in `canBook` (app/src/booking.ts), and they cause all three failures.

### Defect 1: `canBook` adds the request to the array (breaks AC6). This causes BUG-B and T14.

```ts
(bookings as Booking[]).push(request);
```

The function is meant to only answer a question. Instead, it writes every accepted request into the caller's array. The `as Booking[]` cast removes the `readonly` guarantee that the signature promises.

- **BUG-B:** request A 660–720 is free, so the function returns `true` and pushes it. The array now has 4 items where the test expects 3. The diff shows exactly that extra item: `{ room: "A", start: 660, end: 720 }`.
- **T14:** the first call accepts A 900–960 and pushes it. The second call then finds that booking, sees it overlaps the identical request, and returns `false`. That's why the failure is at line 70 (the second call) and not line 69.

### Defect 2: the overlap test counts touching endpoints as a conflict (breaks AC4). This causes BUG-A.

```ts
if (request.start <= b.end && b.start <= request.end) return false;
```

This test uses inclusive (`<=`) comparisons, so intervals that share only an endpoint count as overlapping. For request A 600–660 against booking A 540–600, the check is `600 <= 600 && 540 <= 660`, which is `true`, so the request is refused. AC4 says touching is allowed, so the comparisons must be strict. The same bug also refuses a request that ends exactly when a booking starts (e.g. 480–540 against 540–600).

AC1, AC2 and AC5 are handled correctly, which fits the 13 tests that pass.

## Minimal patch (proposed, not applied)

```diff
 export function canBook(bookings: readonly Booking[], request: Booking): boolean {
   if (request.start >= request.end) return false;
   if (request.start < OPEN_MIN || request.end > CLOSE_MIN) return false;
   for (const b of bookings) {
     if (b.room !== request.room) continue;
-    if (request.start <= b.end && b.start <= request.end) return false;
+    if (request.start < b.end && b.start < request.end) return false;
   }
-  (bookings as Booking[]).push(request);
   return true;
 }
```

That's two lines. Once the cast is gone, `readonly Booking[]` blocks any future mutation at compile time. If a caller relied on `canBook` to save bookings, that caller should push the booking itself after `canBook` returns `true`. Saving and checking are separate jobs.

## Regression tests (proposed)

These use the same fixture (A: 540–600 and 780–840; B: 540–660):

```ts
describe("canBook — regression: purity (AC6) and half-open overlap (AC3/AC4)", () => {
  // AC6: no mutation, for both accepted and refused requests
  it("does not change the bookings array when the request is accepted", () => {
    const bookings = fixture();
    const copy = structuredClone(bookings);
    expect(canBook(bookings, { room: "A", start: 660, end: 720 })).toBe(true);
    expect(bookings).toEqual(copy);
  });

  it("does not change the bookings array when the request is refused", () => {
    const bookings = fixture();
    const copy = structuredClone(bookings);
    expect(canBook(bookings, { room: "A", start: 550, end: 590 })).toBe(false);
    expect(bookings).toEqual(copy);
  });

  it("works on a frozen array (would throw if it tried to push)", () => {
    const bookings = Object.freeze(fixture());
    expect(() => canBook(bookings, { room: "A", start: 660, end: 720 })).not.toThrow();
  });

  it("is idempotent: same request, same answer, many times", () => {
    const bookings = fixture();
    const req = { room: "A", start: 900, end: 960 };
    const answers = [1, 2, 3].map(() => canBook(bookings, req));
    expect(answers).toEqual([true, true, true]);
  });

  // AC4: touching on either side is fine
  it("allows a request that starts exactly when a booking ends", () => {
    expect(canBook(fixture(), { room: "A", start: 600, end: 660 })).toBe(true);
  });

  it("allows a request that ends exactly when a booking starts", () => {
    expect(canBook(fixture(), { room: "A", start: 480, end: 540 })).toBe(true);
  });

  it("allows a request that fills the whole gap between two bookings", () => {
    expect(canBook(fixture(), { room: "A", start: 600, end: 780 })).toBe(true);
  });

  // AC3 boundary: a one-minute overlap is still a conflict (guards against over-correcting)
  it("refuses a request overlapping a booking by one minute at either end", () => {
    expect(canBook(fixture(), { room: "A", start: 599, end: 660 })).toBe(false);
    expect(canBook(fixture(), { room: "A", start: 700, end: 781 })).toBe(false);
  });
});
```

`fixture()` should return a fresh array each time, so that one test can't change another test's data.

The one-minute-overlap test matters: it confirms that switching to strict `<` didn't go too far and start allowing real overlaps. The frozen-array test fails immediately if a `push` is added back.
