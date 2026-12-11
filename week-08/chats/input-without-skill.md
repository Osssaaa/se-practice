Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code.

Acceptance criteria:
AC1: start must be before end.
AC2: the request must lie inside opening hours (08:00-22:00, minutes 480-1320).
AC3: a request that overlaps an existing booking of the same room is refused.
AC4: touching endpoints (one ends exactly when the other starts) are NOT a conflict.
AC5: bookings of other rooms never conflict.
AC6: canBook only answers the question; it never changes the bookings array.

Failing test output:
```
 × tests/booking.test.ts > canBook — Week 07 suite > T14 asking twice gives the same answer
   → expected false to be true // Object.is equality
 × tests/booking.test.ts > canBook — Week 08 regression tests > BUG-A touching endpoints are not a conflict (10:00–11:00 after 09:00–10:00)
   → expected false to be true // Object.is equality
 × tests/booking.test.ts > canBook — Week 08 regression tests > BUG-B canBook does not change the bookings array (available request 660–720)
   → expected [ …(4) ] to deeply equal [ …(3) ]

 FAIL  T14 asking twice gives the same answer
 ❯ tests/booking.test.ts:70:36
     68|     const req = { room: "A", start: 900, end: 960 };
     69|     expect(canBook(bookings, req)).toBe(true);
     70|     expect(canBook(bookings, req)).toBe(true);

 FAIL  BUG-A touching endpoints are not a conflict
 ❯ tests/booking.test.ts:77:69
     76|     // AC4: room A is booked 540–600; a request starting exactly at 600 only touches it.
     77|     expect(canBook(fixture(), { room: "A", start: 600, end: 660 })).toBe(true);

 FAIL  BUG-B canBook does not change the bookings array (available request 660–720)
AssertionError: expected [ …(4) ] to deeply equal [ …(3) ]
  Array [ {A 540-600}, {A 780-840}, {B 540-660},
+   Object { "end": 720, "room": "A", "start": 660 },
  ]
 ❯ tests/booking.test.ts:86:22
     84|     const copy = structuredClone(bookings);
     85|     expect(canBook(bookings, { room: "A", start: 660, end: 720 })).toBe(true);
     86|     expect(bookings).toEqual(copy);

 Test Files  1 failed (1)
      Tests  3 failed | 13 passed (16)
```
Fixture: room A booked 540–600 and 780–840; room B booked 540–660.

Code (app/src/booking.ts):
```ts
export interface Booking { room: string; start: number; end: number; }
export const OPEN_MIN = 480;
export const CLOSE_MIN = 1320;
export function canBook(bookings: readonly Booking[], request: Booking): boolean {
  if (request.start >= request.end) return false;
  if (request.start < OPEN_MIN || request.end > CLOSE_MIN) return false;
  for (const b of bookings) {
    if (b.room !== request.room) continue;
    if (request.start <= b.end && b.start <= request.end) return false;
  }
  (bookings as Booking[]).push(request);
  return true;
}
```
