// Smart Campus room booking — Week 07
// Times are minutes since midnight. Opening hours: 08:00–22:00 (480–1320).

export interface Booking {
  room: string;
  start: number;
  end: number;
}

export const OPEN_MIN = 480;
export const CLOSE_MIN = 1320;

// AC1: start must be before end.
// AC2: the request must lie inside opening hours.
// AC3: a request that overlaps an existing booking of the same room is refused.
// AC4: touching endpoints (one ends exactly when the other starts) are NOT a conflict.
// AC5: bookings of other rooms never conflict.
// AC6: canBook only answers the question; it never changes the bookings array.
export function canBook(bookings: readonly Booking[], request: Booking): boolean {
  if (!Number.isFinite(request.start) || !Number.isFinite(request.end)) return false;
  if (request.room.trim().length === 0) return false;
  if (request.start >= request.end) return false;
  if (request.start < OPEN_MIN || request.end > CLOSE_MIN) return false;
  for (const b of bookings) {
    if (b.room !== request.room) continue;
    if (request.start < b.end && b.start < request.end) return false;
  }
  return true;
}
