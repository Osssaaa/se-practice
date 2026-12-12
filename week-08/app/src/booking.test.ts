import { expect, test } from 'vitest';
import { canBook } from './booking';

const request = () => ({ start: 660, end: 720, now: 540, blocked: false, bookings: [] });
const existing = { start: 600, end: 660 };

test('T01 free interval', () => expect(canBook(request())).toBe(true));
test('T02 free interval between bookings', () => expect(canBook({ ...request(), bookings: [{ start: 570, end: 630 }, { start: 780, end: 840 }] })).toBe(true));
test('T03 identical booking conflicts', () => expect(canBook({ ...request(), bookings: [{ start: 660, end: 720 }] })).toBe(false));
test('T04 overlap at start conflicts', () => expect(canBook({ ...request(), bookings: [{ start: 630, end: 690 }] })).toBe(false));
test('T05 overlap at end conflicts', () => expect(canBook({ ...request(), bookings: [{ start: 690, end: 750 }] })).toBe(false));
test('T06 enclosed request conflicts', () => expect(canBook({ ...request(), bookings: [{ start: 630, end: 750 }] })).toBe(false));
test('T07 enclosing request conflicts', () => expect(canBook({ ...request(), bookings: [{ start: 680, end: 700 }] })).toBe(false));
test('T08 a separate schedule can be free', () => expect(canBook({ ...request(), bookings: [{ start: 480, end: 510 }] })).toBe(true));
test('T09 equal endpoints are invalid', () => expect(canBook({ ...request(), end: 660 })).toBe(false));
test('T10 reversed endpoints are invalid', () => expect(canBook({ ...request(), end: 659 })).toBe(false));
test('T11 start in the past is invalid', () => expect(canBook({ ...request(), now: 661 })).toBe(false));
test('T12 end after midnight is invalid', () => expect(canBook({ ...request(), start: 1400, end: 1441 })).toBe(false));
test('T13 exactly 120 minutes is valid', () => expect(canBook({ ...request(), end: 780 })).toBe(true));
test('T14 availability is repeatable', () => {
  const slot = { ...request(), bookings: [] };
  expect(canBook(slot)).toBe(true);
  expect(canBook(slot)).toBe(true);
});
test('Blocked room is unavailable', () => expect(canBook({ ...request(), blocked: true })).toBe(false));
test('121 minutes is too long', () => expect(canBook({ ...request(), end: 781 })).toBe(false));
test('An interval may end at midnight', () => expect(canBook({ ...request(), start: 1390, end: 1440 })).toBe(true));

test('BUG-A touching a booking remains available', () => {
  expect(canBook({ ...request(), bookings: [existing] })).toBe(true);
});
test('BUG-B available probe preserves bookings', () => {
  const bookings = [{ start: 600, end: 630 }];
  const copy = structuredClone(bookings);
  expect(canBook({ ...request(), bookings })).toBe(true);
  expect(bookings).toEqual(copy);
});
