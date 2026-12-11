import type { Interval } from './booking';

export type Room = { id: string; name: string; capacity: number; equipment: string[]; blocked: boolean; bookings: Interval[] };

export const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', capacity: 12, equipment: ['Projector', 'Whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', capacity: 8, equipment: ['Whiteboard'], blocked: false, bookings: [] },
  { id: 'c310', name: 'Room C-310', capacity: 24, equipment: ['Projector', 'Video call'], blocked: false, bookings: [{ start: 780, end: 840 }] },
  { id: 'd115', name: 'Room D-115', capacity: 16, equipment: ['Projector', 'Whiteboard'], blocked: true, bookings: [] },
];
