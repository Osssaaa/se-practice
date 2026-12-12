import { canBook } from './booking';

type Schedule = Omit<Parameters<typeof canBook>[0], 'start' | 'end'>;

function toMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

export function availabilityMessage(start: string, end: string, schedule: Schedule): string {
  if (!start || !end) return 'Enter a start and end time.';

  return canBook({ ...schedule, start: toMinutes(start), end: toMinutes(end) })
    ? 'Available'
    : 'Unavailable';
}
