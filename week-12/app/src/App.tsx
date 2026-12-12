import { useState } from 'react';
import { availabilityMessage, availabilityRequest } from './availability';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, mockAdapter, mockFailureAdapter } from './explain';

const bookings = [{ start: 600, end: 660 }];
export default function App() {
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [blocked, setBlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [result, setResult] = useState<{ key: string; value: Awaited<ReturnType<typeof explainAvailability>> }>();
  const [pending, setPending] = useState(false);
  const schedule = { now: 540, blocked, bookings };
  const message = checked && availabilityMessage(start, end, schedule);
  const key = JSON.stringify([start, end, blocked, simulateFailure]);

  async function explain() {
    const request = availabilityRequest(start, end, schedule);
    setPending(true);
    setResult(undefined);
    const value = await explainAvailability(
      { roomLabel: 'Room A-101', start, end, isAvailable: canBook(request), reasonCode: availabilityReason(request) },
      simulateFailure ? mockFailureAdapter : mockAdapter,
    );
    setResult({ key, value });
    setPending(false);
  }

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
      {checked && <p role="status">{message}</p>}
      {checked && (
        <section className="explanation" aria-label="Explanation of availability">
          <label><input type="checkbox" checked={simulateFailure}
            onChange={event => setSimulateFailure(event.target.checked)} /> Simulate API failure</label>
          <button type="button" disabled={pending} onClick={() => void explain()}>Explain availability</button>
          {pending && <p aria-live="polite">Preparing explanation…</p>}
          {result?.key === key && (
            <div aria-live="polite">
              <h2>{result.value.source === 'generated' ? 'Generated explanation (mock)' : 'Fallback explanation'}</h2>
              <p>{result.value.explanation}</p>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
