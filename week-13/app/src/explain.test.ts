import { expect, test, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { availabilityRequest } from './availability';
import { explainAvailability, mockAdapter, type ExplanationInput } from './explain';

function input(start = '11:00', end = '12:00', blocked = false): ExplanationInput {
  const request = availabilityRequest(start, end, { now: 540, blocked, bookings: [{ start: 600, end: 660 }] });
  return { start, end, roomLabel: 'Room A-101', isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}

test('E1 F1: touching is available and explained', async () => {
  const request = input();
  expect(request.reasonCode).toBe('available');
  expect(await explainAvailability(request)).toEqual({ explanation: 'Available because the room is free.', source: 'generated' });
});
test('E2 F2: overlap is explained as unavailable', async () => {
  const request = input('10:30', '11:30');
  expect(request.isAvailable).toBe(false);
  expect(request.reasonCode).toBe('overlap');
  expect((await explainAvailability(request)).explanation).toBe('Unavailable because the request overlaps an existing booking.');
});
test('E3 F2: blocked room remains unavailable', async () => {
  const request = input('11:00', '12:00', true);
  expect(request.reasonCode).toBe('room_blocked');
  expect((await explainAvailability(request)).explanation).toBe('Unavailable because the room is blocked.');
});
test('E4 F3: reversed times have a reason and malformed times are rejected', async () => {
  const reversed = input('12:30', '12:00');
  expect(reversed.reasonCode).toBe('invalid_time');
  expect((await explainAvailability(reversed)).explanation).toBe('Unavailable because the requested time range is invalid.');
  expect((await explainAvailability({ ...reversed, start: '25:00' })).source).toBe('fallback');
});
test('E5 F1: past start retains its deterministic reason', async () => {
  const request = input('08:00', '08:30');
  expect(request.reasonCode).toBe('past_time');
  expect((await explainAvailability(request)).explanation).toBe('Unavailable because the start time is not in the future.');
});
test('E6 F3: blank label does not call the adapter', async () => {
  let calls = 0;
  const result = await explainAvailability({ ...input(), roomLabel: ' ' }, async value => {
    calls++;
    return mockAdapter(value);
  });
  expect(calls).toBe(0);
  expect(result.source).toBe('fallback');
});
test('E7 F3: a 500-character label is rejected', async () => {
  expect((await explainAvailability({ ...input(), roomLabel: 'a'.repeat(500) })).source).toBe('fallback');
});
test('E8 F4: a nonresponding adapter falls back at its timeout', async () => {
  vi.useFakeTimers();
  try {
    const result = explainAvailability(input(), () => new Promise(() => {}), 20);
    await vi.advanceTimersByTimeAsync(20);
    expect(await result).toEqual({ explanation: 'Available because the room is free.', source: 'fallback' });
  } finally {
    vi.useRealTimers();
  }
});
test('E9 F4: simulated adapter error falls back to the deterministic reason', async () => {
  const result = await explainAvailability(input(), async () => { throw new Error('test adapter failure'); });
  expect(result).toEqual({ explanation: 'Available because the room is free.', source: 'fallback' });
});

test('V1: matching status with the wrong reason is rejected', async () => {
  const result = await explainAvailability(input('11:00', '12:00', true),
    async () => ({ explanation: 'Unavailable because the request overlaps an existing booking.' }));
  expect(result).toEqual({ explanation: 'Unavailable because the room is blocked.', source: 'fallback' });
});

test('V2: an invented time in words is rejected', async () => {
  const result = await explainAvailability(input('11:00', '11:30'),
    async () => ({ explanation: 'Available because the room is free until noon.' }));
  expect(result).toEqual({ explanation: 'Available because the room is free.', source: 'fallback' });
});

test('V3: a settled adapter clears its deadline timer', async () => {
  vi.useFakeTimers();
  try {
    await explainAvailability(input());
    expect(vi.getTimerCount()).toBe(0);
    await explainAvailability(input(), async () => { throw new Error('test adapter failure'); });
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});
