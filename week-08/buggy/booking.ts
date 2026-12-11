// PROVIDED BUGGY VERSION — copy the whole canBook over yours, change nothing.
// Contains two seeded defects (BUG-A, BUG-B).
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
