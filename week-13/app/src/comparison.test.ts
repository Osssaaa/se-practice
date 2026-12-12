import { expect, test } from 'vitest';
import { BOOKINGS, checkAvailability } from './comparison';

const cases = [
  ['T1', '11:30', '60', false, 'available'],
  ['T2', '10:30', '60', false, 'overlap'],
  ['T3', '11:30', '60', true, 'room_blocked'],
  ['T4', '11:30', '0', false, 'invalid_time'],
  ['T5', '11:30', '121', false, 'too_long'],
  ['T6', '08:00', '30', false, 'past_time'],
  ['T7', '13:00', '60', false, 'available'],
] as const;

const run = (start: string, durationMinutes: string, roomBlocked: boolean) =>
  checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00', bookings: BOOKINGS });

for (const [id, start, duration, blocked, expected] of cases) {
  test(id + ' returns ' + expected, () => {
    expect(run(start, duration, blocked)).toMatchObject({ reasonCode: expected, isAvailable: expected === 'available' });
  });
}

test('T8 preserves both bookings across all seven checks', () => {
  const before = structuredClone(BOOKINGS);
  for (const [, start, duration, blocked] of cases) run(start, duration, blocked);
  expect(BOOKINGS).toEqual(before);
});

test('Malformed or out-of-day input is invalid before booking checks', () => {
  for (const duration of ['abc', '-5', '1.5', '']) expect(run('11:30', duration, false).reasonCode).toBe('invalid_time');
  expect(run('23:30', '31', false).reasonCode).toBe('invalid_time');
  expect(run('23:30', '30', false).reasonCode).toBe('available');
});

test('C3: 121 minutes stays too_long and gives an actionable limit', () => {
  expect(run('11:30', '121', false)).toEqual({
    isAvailable: false,
    reasonCode: 'too_long',
    message: 'You entered 121 minutes. Choose 120 minutes or less.',
  });
});
