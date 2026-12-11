import type { Room } from './rooms';

type Criteria = { attendees: number; equipment: readonly string[] };

export function filterRooms(rooms: readonly Room[], { attendees, equipment }: Criteria): Room[] {
  return rooms.filter(room => room.capacity >= attendees && equipment.every(item => room.equipment.includes(item)));
}
