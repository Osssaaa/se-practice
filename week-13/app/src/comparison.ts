import { availabilityReason, type BookingRequest, type ReasonCode } from './booking';

export const BOOKINGS = Object.freeze([
  Object.freeze({ start: 600, end: 660 }),
  Object.freeze({ start: 840, end: 900 }),
]);

export type ComparisonInput = {
  start: string;
  durationMinutes: string;
  roomBlocked: boolean;
  now: string;
  bookings: BookingRequest['bookings'];
};

const clock = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
const wholeMinutes = /^[0-9]{1,4}$/;

function clockMinutes(value: string): number {
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

export function validateRequest(input: ComparisonInput): BookingRequest | undefined {
  if (!clock.test(input.start) || !clock.test(input.now) || !wholeMinutes.test(input.durationMinutes)) {
    return undefined;
  }
  const start = clockMinutes(input.start);
  const duration = Number(input.durationMinutes);
  if (duration === 0 || start + duration > 1440) return undefined;
  return { start, end: start + duration, now: clockMinutes(input.now), blocked: input.roomBlocked, bookings: input.bookings };
}

const messages: Record<Exclude<ReasonCode, 'too_long'>, string> = {
  available: 'Room A-101 is available for this interval.',
  invalid_time: 'Enter valid times and a positive whole-minute duration within the day.',
  past_time: 'Choose a start time later than the current time.',
  room_blocked: 'Room A-101 is blocked.',
  overlap: 'The interval overlaps an existing booking.',
};

export function checkAvailability(input: ComparisonInput) {
  const request = validateRequest(input);
  const reasonCode = request ? availabilityReason(request) : 'invalid_time';
  const message = reasonCode === 'too_long'
    ? `You entered ${input.durationMinutes} minutes. Choose 120 minutes or less.`
    : messages[reasonCode];
  return { isAvailable: reasonCode === 'available', reasonCode, message };
}
