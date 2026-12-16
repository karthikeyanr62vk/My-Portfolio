import { useState, useEffect } from 'react';
import type { ProjectDemoType } from '../data/projects';

function EventManagementDemo() {
  const [role, setRole] = useState<'Attendee' | 'Organizer'>('Attendee');
  const [events, setEvents] = useState([
    { id: 1, title: 'Java Spring Boot Workshop', date: 'Mar 24', seats: 12, joined: false, tag: 'Backend' },
    { id: 2, title: 'React & TypeScript Hackathon', date: 'Apr 02', seats: 5, joined: true, tag: 'Full Stack' },
    { id: 3, title: 'Cloud & DevOps Bootcamp', date: 'Apr 15', seats: 0, joined: false, tag: 'Cloud' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const toggleRsvp = (id: number) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        if (!ev.joined && ev.seats <= 0) return ev;
        return {
          ...ev,
          joined: !ev.joined,
          seats: ev.joined ? ev.seats + 1 : ev.seats - 1,
        };
      })
    );
  };

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      { id: Date.now(), title: newTitle.trim(), date: 'May 10', seats: 25, joined: false, tag: 'New' },
      ...prev,
    ]);
    setNewTitle('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 dark:bg-slate-800/80 p-3 rounded-xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Simulated Role View
        </span>
        <div className="flex gap-1.5">
          {(['Attendee', 'Organizer'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                role === r
                  ? 'bg-purple-600 text-white shadow'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {role === 'Organizer' && (
        <form onSubmit={addEvent} className="flex gap-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Publish a new campus event..."
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
          >
            + Publish
          </button>
        </form>
      )}

      <div className="space-y-2.5">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-slate-900 dark:text-white">{ev.title}</span>
                <span className="px-2 py-0.5 text-[11px] rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                  {ev.tag}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {ev.date} • {ev.seats > 0 ? `${ev.seats} seats remaining` : 'Sold out'}
              </p>
            </div>
            <button
              type="button"
              disabled={!ev.joined && ev.seats === 0}
              onClick={() => toggleRsvp(ev.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                ev.joined
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                  : ev.seats === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-slate-800'
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              {ev.joined ? '✓ Registered' : ev.seats === 0 ? 'Full' : 'RSVP'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieBookingDemo() {
  const occupied = new Set(['A2', 'A3', 'B4', 'C1']);
  const seats = ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5', 'C1', 'C2', 'C3', 'C4', 'C5'];
  const [selected, setSelected] = useState<string[]>(['B2']);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const toggleSeat = (seat: string) => {
    if (occupied.has(seat)) return;
    setConfirmed(null);
    setSelected((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]));
  };

  const pricePerSeat = (seat: string) => (seat.startsWith('C') ? 220 : 160);
  const total = selected.reduce((sum, s) => sum + pricePerSeat(s), 0);

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="h-2 w-3/4 mx-auto rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-pink-400 opacity-70 mb-1" />
        <span className="text-[11px] uppercase tracking-widest text-slate-400">Screen This Way</span>
      </div>

      <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
        {seats.map((seat) => {
          const isOccupied = occupied.has(seat);
          const isSelected = selected.includes(seat);
          return (
            <button
              key={seat}
              type="button"
              disabled={isOccupied}
              onClick={() => toggleSeat(seat)}
              className={`py-2 rounded-lg text-xs font-bold transition ${
                isOccupied
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                  : isSelected
                  ? 'bg-rose-600 text-white shadow-md scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-100 dark:hover:bg-rose-900/40'
              }`}
            >
              {seat}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-sm">
        <div>
          <span className="text-slate-600 dark:text-slate-300">Seats: </span>
          <strong className="text-slate-900 dark:text-white">
            {selected.length ? selected.join(', ') : 'None'}
          </strong>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Row A–B ₹160 • Row C (VIP) ₹220
          </div>
        </div>
        <button
          type="button"
          disabled={selected.length === 0}
          onClick={() => setConfirmed(`BK-${Math.floor(100000 + Math.random() * 900000)}`)}
          className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white text-xs font-semibold"
        >
          Book ₹{total}
        </button>
      </div>

      {confirmed && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
          ✓ Ticket Confirmed! Reference ID: <strong>{confirmed}</strong> for seats {selected.join(', ')}.
        </div>
      )}
    </div>
  );
}

function SoundMonitorDemo() {
  const [decibels, setDecibels] = useState(58);
  const [autoSample, setAutoSample] = useState(true);

  useEffect(() => {
    if (!autoSample) return;
    const id = setInterval(() => {
      setDecibels((prev) => {
        const delta = Math.floor(Math.random() * 19) - 9;
        return Math.max(35, Math.min(98, prev + delta));
      });
    }, 1100);
    return () => clearInterval(id);
  }, [autoSample]);

  const status =
    decibels >= 80
      ? { label: 'HIGH NOISE ALERT', color: 'text-red-600 bg-red-100 dark:bg-red-950/60 dark:text-red-300' }
      : decibels >= 65
      ? { label: 'MODERATE', color: 'text-amber-600 bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300' }
      : { label: 'SAFE ZONE', color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300' };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Live Sensor Telemetry</div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{decibels} dB</div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.color}`}>{status.label}</span>
        </div>

        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
          <div
            className={`h-full transition-all duration-500 ${
              decibels >= 80 ? 'bg-red-500' : decibels >= 65 ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${decibels}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <input
            type="range"
            min={35}
            max={98}
            value={decibels}
            onChange={(e) => {
              setAutoSample(false);
              setDecibels(Number(e.target.value));
            }}
            aria-label="Simulate decibel level"
            className="flex-1 accent-emerald-600"
          />
          <button
            type="button"
            onClick={() => setAutoSample((a) => !a)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            {autoSample ? 'Pause Sensor' : 'Auto Sample'}
          </button>
        </div>
      </div>
    </div>
  );
}

function SentimentMlDemo() {
  const [review, setReview] = useState(
    'Brilliant cinematography and gripping storyline! The lead performance was outstanding.'
  );

  const positiveWords = ['brilliant', 'great', 'amazing', 'outstanding', 'gripping', 'love', 'excellent', 'good', 'best', 'superb'];
  const negativeWords = ['boring', 'bad', 'worst', 'terrible', 'poor', 'awful', 'waste', 'slow', 'disappointing', 'weak'];

  const tokens = review.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
  const posHits = tokens.filter((t) => positiveWords.includes(t));
  const negHits = tokens.filter((t) => negativeWords.includes(t));
  const score = posHits.length - negHits.length;
  const isPositive = score >= 0;
  const confidence = Math.min(97, 68 + Math.abs(score) * 9);

  return (
    <div className="space-y-3">
      <textarea
        rows={3}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Type a movie review to test sentiment..."
        className="w-full p-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 resize-none"
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setReview('Amazing visuals and an unforgettable soundtrack. Loved every minute!')}
          className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          Sample Positive
        </button>
        <button
          type="button"
          onClick={() => setReview('Slow pacing, weak script, and disappointing ending. Total waste of time.')}
          className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          Sample Negative
        </button>
      </div>
      <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">SVM Classification Output</div>
          <div className={`text-base font-bold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {isPositive ? 'Positive Sentiment 👍' : 'Negative Sentiment 👎'}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-500 dark:text-slate-400">Confidence</div>
          <div className="text-lg font-bold text-slate-900 dark:text-white">{confidence}%</div>
        </div>
      </div>
    </div>
  );
}

function EcommerceDemo() {
  const items = [
    { id: 1, name: 'Mechanical Keyboard', price: 2499 },
    { id: 2, name: 'Wireless Mouse', price: 999 },
    { id: 3, name: 'USB-C Hub', price: 1299 },
  ];
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1 });

  const updateQty = (id: number, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const total = items.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
        >
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">₹{item.price}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateQty(item.id, -1)}
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold"
            >
              -
            </button>
            <span className="w-5 text-center text-sm font-semibold">{cart[item.id] ?? 0}</span>
            <button
              type="button"
              onClick={() => updateQty(item.id, 1)}
              className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold"
            >
              +
            </button>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-sm font-semibold">
        <span>Cart Total</span>
        <span className="text-blue-600 dark:text-blue-400">₹{total}</span>
      </div>
    </div>
  );
}

function CalculatorDemo() {
  const [display, setDisplay] = useState('0');
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  const pressNum = (n: string) => {
    if (resetNext || display === '0') {
      setDisplay(n);
      setResetNext(false);
    } else {
      setDisplay(display + n);
    }
  };

  const compute = (a: number, b: number, operator: string) => {
    switch (operator) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const pressOp = (nextOp: string) => {
    const current = parseFloat(display);
    if (prevVal !== null && op && !resetNext) {
      const result = compute(prevVal, current, op);
      setDisplay(Number.isNaN(result) ? 'Error' : String(Number(result.toFixed(6))));
      setPrevVal(Number.isNaN(result) ? null : result);
    } else {
      setPrevVal(current);
    }
    setOp(nextOp);
    setResetNext(true);
  };

  const pressEquals = () => {
    if (prevVal === null || !op) return;
    const result = compute(prevVal, parseFloat(display), op);
    setDisplay(Number.isNaN(result) ? 'Error' : String(Number(result.toFixed(6))));
    setPrevVal(null);
    setOp(null);
    setResetNext(true);
  };

  const clear = () => {
    setDisplay('0');
    setPrevVal(null);
    setOp(null);
    setResetNext(false);
  };

  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+'];

  return (
    <div className="max-w-xs mx-auto p-4 rounded-2xl bg-slate-900 text-white shadow-inner space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{prevVal !== null && op ? `${prevVal} ${op}` : 'Ready'}</span>
        <button type="button" onClick={clear} className="text-rose-400 hover:text-rose-300 font-semibold">
          AC
        </button>
      </div>
      <div className="text-right text-2xl font-mono font-bold truncate bg-slate-800 px-3 py-2 rounded-xl">
        {display}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              if (['+', '-', '×', '÷'].includes(k)) pressOp(k);
              else if (k === '=') pressEquals();
              else pressNum(k);
            }}
            className={`py-2.5 rounded-lg font-bold text-sm transition ${
              k === '='
                ? 'bg-purple-600 hover:bg-purple-500'
                : ['+', '-', '×', '÷'].includes(k)
                ? 'bg-slate-700 hover:bg-slate-600 text-cyan-300'
                : 'bg-slate-800 hover:bg-slate-700'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectDemoSimulator({ demoType }: { demoType: ProjectDemoType }) {
  switch (demoType) {
    case 'event-management':
      return <EventManagementDemo />;
    case 'movie-booking':
      return <MovieBookingDemo />;
    case 'sound-monitor':
      return <SoundMonitorDemo />;
    case 'sentiment-ml':
      return <SentimentMlDemo />;
    case 'ecommerce':
      return <EcommerceDemo />;
    case 'calculator':
      return <CalculatorDemo />;
  }
}
