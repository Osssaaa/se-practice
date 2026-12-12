import { canBook, type BookingRequest } from './booking';

type Schedule = Omit<BookingRequest, 'start' | 'end'>;

function toMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

export function availabilityRequest(start: string, end: string, schedule: Schedule): BookingRequest {
  return { ...schedule, start: toMinutes(start), end: toMinutes(end) };
}

export function availabilityMessage(start: string, end: string, schedule: Schedule): string {
  if (!start || !end) return 'Enter a start and end time.';
  return canBook(availabilityRequest(start, end, schedule)) ? 'Available' : 'Unavailable';
}
