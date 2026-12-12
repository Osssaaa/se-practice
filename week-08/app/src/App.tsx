import { useState } from 'react';
import { canBook } from './booking';

const bookings = [{ start: 600, end: 660 }];
const toMinutes = (time: string) => {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
};

export default function App() {
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [blocked, setBlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const available = checked && canBook({ start: toMinutes(start), end: toMinutes(end), now: 540, blocked, bookings });

  return (
    <main>
      <h1>Smart Campus room availability</h1>
      <p>Room A-101 · Current time 09:00 · Existing booking 10:00–11:00</p>
      <div className="times">
        <label>Start<input type="time" value={start} onChange={event => setStart(event.target.value)} /></label>
        <label>End<input type="time" value={end} onChange={event => setEnd(event.target.value)} /></label>
      </div>
      <label className="blocked"><input type="checkbox" checked={blocked} onChange={event => setBlocked(event.target.checked)} /> Room blocked</label>
      <button type="button" onClick={() => setChecked(true)}>Check availability</button>
      {checked && <p role="status">{available ? 'Available' : 'Unavailable'}</p>}
    </main>
  );
}
