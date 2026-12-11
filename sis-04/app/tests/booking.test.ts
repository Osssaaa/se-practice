import { expect, test } from 'vitest';
import { canBook } from '../src/booking';

const request = { start: 600, end: 660, now: 540, blocked: false, bookings: [] };

test('AC1 rejects reversed, zero-length and past intervals', () => {
  expect(canBook({ ...request, end: 599 })).toBe(false);
  expect(canBook({ ...request, end: 600 })).toBe(false);
  expect(canBook({ ...request, now: 601 })).toBe(false);
  expect(canBook({ ...request, now: 600 })).toBe(false);
});
test('AC2 B1 accepts exactly 120 minutes', () => {
  expect(canBook({ ...request, end: 720 })).toBe(true);
});
test('B2 rejects 121 minutes', () => {
  expect(canBook({ ...request, end: 721 })).toBe(false);
});
test('AC3 rejects a blocked room', () => {
  expect(canBook({ ...request, blocked: true })).toBe(false);
});
test('AC4 B3 accepts contact at either endpoint', () => {
  expect(canBook({ ...request, bookings: [{ start: 550, end: 600 }, { start: 660, end: 700 }] })).toBe(true);
});
test('B4 rejects an overlap', () => {
  expect(canBook({ ...request, bookings: [{ start: 650, end: 700 }] })).toBe(false);
});
test('AC5 keeps booking input unchanged', () => {
  const bookings = [{ start: 650, end: 700 }];
  const original = structuredClone(bookings);
  expect(canBook({ ...request, bookings })).toBe(false);
  expect(bookings).toEqual(original);
});
