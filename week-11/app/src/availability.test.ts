import { expect, test } from 'vitest';
import { availabilityMessage } from './availability';

test('R2 asks for a time when either input is empty', () => {
  const schedule = { now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
  expect(availabilityMessage('', '12:00', schedule)).toBe('Enter a start and end time.');
  expect(availabilityMessage('11:00', '', schedule)).toBe('Enter a start and end time.');
});
