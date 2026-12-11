import type { Room } from './rooms';

export type Interval = { start: number; end: number };
type Times = Interval & { now: number };
type Availability = Times & { blocked: boolean; bookings: readonly Interval[] };

export function canBook({ start, end, now, blocked, bookings }: Availability): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now) || end - start > 120 || blocked) return false;
  return !bookings.some(booking => start < booking.end && end > booking.start);
}

export function checkRoom(rooms: readonly Room[], roomId: string, request: Times): boolean {
  const room = rooms.find(candidate => candidate.id === roomId);
  if (!room) return false;
  return canBook({ ...request, blocked: room.blocked, bookings: room.bookings });
}
