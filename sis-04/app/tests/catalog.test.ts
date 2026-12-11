import { expect, test } from 'vitest';
import { checkRoom } from '../src/booking';
import { filterRooms } from '../src/filter';
import type { Room } from '../src/rooms';

const rooms: Room[] = [
  { id: 'a', name: 'A', capacity: 12, equipment: ['Projector', 'Whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b', name: 'B', capacity: 8, equipment: ['Whiteboard'], blocked: false, bookings: [] },
  { id: 'c', name: 'C', capacity: 11, equipment: ['Projector'], blocked: false, bookings: [] },
  { id: 'd', name: 'D', capacity: 16, equipment: ['Projector', 'Whiteboard'], blocked: true, bookings: [] },
];
const request = { start: 600, end: 660, now: 540 };

test('F1 B5 includes exact capacity', () => {
  expect(filterRooms(rooms, { attendees: 12, equipment: [] })).toContain(rooms[0]);
});
test('B6 excludes capacity one below', () => {
  expect(filterRooms(rooms, { attendees: 12, equipment: [] })).not.toContain(rooms[2]);
});
test('F2 requires all selected equipment', () => {
  expect(filterRooms(rooms, { attendees: 1, equipment: ['Projector', 'Whiteboard'] })).toEqual([rooms[0], rooms[3]]);
});
test('F3 denies a blocked room even when it matches', () => {
  expect(filterRooms(rooms, { attendees: 16, equipment: ['Whiteboard'] })).toEqual([rooms[3]]);
  expect(checkRoom(rooms, 'd', request)).toBe(false);
});
test('F4 returns no rooms when the capacity is impossible', () => {
  expect(filterRooms(rooms, { attendees: 99, equipment: [] })).toEqual([]);
});
test('F5 checks the selected room against the same interval', () => {
  expect(checkRoom(rooms, 'a', request)).toBe(false);
  expect(checkRoom(rooms, 'b', request)).toBe(true);
  expect(checkRoom(rooms, 'unknown', request)).toBe(false);
});
test('INT checks a room returned by the filter', () => {
  const matching = filterRooms(rooms, { attendees: 8, equipment: ['Whiteboard'] });
  expect(matching.map(room => room.id)).toEqual(['a', 'b', 'd']);
  expect(checkRoom(rooms, matching[1].id, request)).toBe(true);
});
