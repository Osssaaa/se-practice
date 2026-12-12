import { useState } from 'react';
import { BOOKINGS, checkAvailability } from './comparison';

const formatTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map(value => String(value).padStart(2, '0')).join(':');

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof checkAvailability>>();

  return (
    <main>
      <p className="eyebrow">Smart Campus</p>
      <h1>Check room availability</h1>
      <p className="room">Room A-101</p>
      <form onSubmit={event => {
        event.preventDefault();
        setResult(checkAvailability({ start, durationMinutes, now, roomBlocked, bookings: BOOKINGS }));
      }} onChange={() => setResult(undefined)}>
        <div className="times">
          <label>Start<input type="time" value={start} onChange={event => setStart(event.target.value)} /></label>
          <label>Duration (minutes)<input inputMode="numeric" value={durationMinutes} onChange={event => setDurationMinutes(event.target.value)} /></label>
          <label>Current time<input type="time" value={now} onChange={event => setNow(event.target.value)} /></label>
        </div>
        <label><input type="checkbox" checked={roomBlocked} onChange={event => setRoomBlocked(event.target.checked)} /> Room blocked</label>
        <button type="submit">Check availability</button>
      </form>
      {result && (
        <div className={'result ' + (result.isAvailable ? 'available' : 'unavailable')} role="status">
          <strong data-available={result.isAvailable}>{result.isAvailable ? 'Available' : 'Unavailable'}</strong>
          <code data-reason>{result.reasonCode}</code>
          <p data-message>{result.message}</p>
        </div>
      )}
      <section aria-labelledby="schedule" className="schedule">
        <h2 id="schedule">Existing bookings</h2>
        <ul>{BOOKINGS.map(({start: first, end}, index) => (
          <li key={first} data-booking={`${first}-${end}`}>B{index + 1} · {formatTime(first)}–{formatTime(end)}</li>
        ))}</ul>
      </section>
    </main>
  );
}
