import { useState } from 'react';
import { checkRoom } from './booking';
import { filterRooms } from './filter';
import { ROOMS } from './rooms';

const equipmentOptions = [...new Set(ROOMS.flatMap(room => room.equipment))];
const toMinutes = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};
const formatTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map(part => String(part).padStart(2, '0')).join(':');

export default function App() {
  const [attendees, setAttendees] = useState('1');
  const [equipment, setEquipment] = useState<string[]>([]);
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('10:00');
  const [end, setEnd] = useState('11:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [checked, setChecked] = useState(false);

  const matches = filterRooms(ROOMS, { attendees: Number(attendees) || 1, equipment });
  const room = matches.find(candidate => candidate.id === roomId) ?? matches[0];
  const complete = Boolean(now && start && (end || endOfDay));
  const available = room && complete && checkRoom(ROOMS, room.id, {
    now: toMinutes(now), start: toMinutes(start), end: endOfDay ? 1440 : toMinutes(end),
  });

  return (
    <main className="page">
      <header>
        <p className="brand">Smart Campus</p>
        <h1>Room availability</h1>
      </header>

      <div className="workspace">
        <section className="panel">
          <h2>Find a room</h2>
          <label className="field">Attendees
            <input type="number" min="1" value={attendees} onChange={event => setAttendees(event.target.value)} />
          </label>
          <fieldset>
            <legend>Required equipment</legend>
            <div className="chips">
              {equipmentOptions.map(item => (
                <label className="chip" key={item}>
                  <input type="checkbox" checked={equipment.includes(item)}
                    onChange={event => setEquipment(event.target.checked
                      ? [...equipment, item] : equipment.filter(value => value !== item))} />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="match-count" role="status">{matches.length} {matches.length === 1 ? 'matching room' : 'matching rooms'}</p>
          {matches.length === 0 ? (
            <p className="empty">No rooms match your requirements. Reduce the attendee count or remove equipment filters.</p>
          ) : (
            <fieldset className="rooms">
              <legend>Select a room</legend>
              {matches.map(option => (
                <label key={option.id} className="room-card">
                  <input type="radio" name="room" value={option.id} checked={room?.id === option.id}
                    onChange={() => setRoomId(option.id)} />
                  <span>
                    <strong>{option.name}</strong>
                    <small>{option.capacity} seats · {option.equipment.join(', ')}</small>
                  </span>
                  {option.blocked && <span className="blocked">Blocked</span>}
                </label>
              ))}
            </fieldset>
          )}
        </section>

        <section className="panel booking">
          <h2>Check a time</h2>
          <p className="room-name">{room?.name ?? 'No room selected'}</p>
          <div className="times">
            <label className="field">Current time<input type="time" value={now} onChange={event => setNow(event.target.value)} /></label>
            <label className="field">Start<input type="time" value={start} onChange={event => setStart(event.target.value)} /></label>
            <label className="field">End<input type="time" value={end} disabled={endOfDay} onChange={event => setEnd(event.target.value)} /></label>
          </div>
          <label className="inline"><input type="checkbox" checked={endOfDay}
            onChange={event => setEndOfDay(event.target.checked)} /> Ends at 24:00</label>
          <button type="button" disabled={!room} onClick={() => setChecked(true)}>Check availability</button>
          {checked && room && (
            <p className={available ? 'verdict success' : 'verdict'} role="status" data-result>
              {complete ? (available ? 'Available' : 'Unavailable') : 'Fill in the current time, start and end.'}
            </p>
          )}
          {room && (
            <div className="bookings">
              <h3>Existing bookings</h3>
              {room.bookings.length ? (
                <ul>{room.bookings.map(booking => <li key={booking.start}>{formatTime(booking.start)}–{formatTime(booking.end)}</li>)}</ul>
              ) : <p>No bookings</p>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
