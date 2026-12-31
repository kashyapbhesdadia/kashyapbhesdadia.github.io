import { useState } from "react";
import { hours, stores } from "./data";

const total = (store: (typeof stores)[number]) => store.sold.reduce((sum, n) => sum + n, 0);
const BIGGEST_TOTAL = Math.max(...stores.map(total));
const BIGGEST_HOUR = Math.max(...stores.flatMap((store) => store.sold));

function TokenCard() {
  const [current, setCurrent] = useState(42);

  return (
    <div className="mini-card token-card">
      <div>
        <h4>Token queue</h4>
        <p className="muted">Now serving</p>
        <p key={current} className="token-now" aria-live="polite">{current}</p>
      </div>
      <div className="token-next">
        <p className="muted">Up next</p>
        <ul>
          {[1, 2, 3].map((n) => <li key={n}>{current + n}</li>)}
        </ul>
        <button type="button" onClick={() => setCurrent(current + 1)}>Call next token</button>
      </div>
    </div>
  );
}

// Small, clickable versions of the pharmacy screens. The numbers are made up.
function PharmacyDemo() {
  const [store, setStore] = useState(stores[0]);
  const [hovered, setHovered] = useState<number | null>(null);

  const busiest = store.sold.indexOf(Math.max(...store.sold));
  const shown = hovered ?? busiest;

  return (
    <div className="mini-cards">
      <TokenCard />

      <div className="mini-card">
        <h4>Which store sells most</h4>
        <p className="muted">Medicines sold today</p>
        <div className="store-bars">
          {stores.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={item === store}
              onClick={() => setStore(item)}
            >
              <span>{item.name}</span>
              <span>{total(item)}</span>
              <i style={{ width: `${(total(item) / BIGGEST_TOTAL) * 100}%` }} />
            </button>
          ))}
        </div>
      </div>

      <div className="mini-card">
        <h4>When it sells</h4>
        <p className="muted">{store.name}, by time of day</p>
        <p className="hour-readout">
          {hovered === null && "Busiest: "}
          {hours[shown]}:00 to {hours[shown] + 2}:00, {store.sold[shown]} sold
        </p>
        <ul className="hour-bars" onMouseLeave={() => setHovered(null)}>
          {store.sold.map((count, i) => (
            <li
              key={hours[i]}
              className={i === shown ? "is-shown" : ""}
              onMouseEnter={() => setHovered(i)}
              onClick={() => setHovered(i)}
            >
              <span className="hour-track">
                <i style={{ height: `${(count / BIGGEST_HOUR) * 100}%` }} />
              </span>
              <span aria-hidden="true">{hours[i]}</span>
              <span className="sr-only">{hours[i]}:00 to {hours[i] + 2}:00: {count} sold</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mini-note muted">Demo with sample data. Pick a store to see its busiest hours.</p>
    </div>
  );
}

export default PharmacyDemo;
