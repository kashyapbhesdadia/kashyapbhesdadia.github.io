import { useState } from "react";

const BOOKED = ["L2", "L5", "U1", "U6"];
const DECKS = [
  { name: "Lower deck", seats: ["L1", "L2", "L3", "L4", "L5", "L6"] },
  { name: "Upper deck", seats: ["U1", "U2", "U3", "U4", "U5", "U6"] },
];

// A small, playable version of the seat picker from the bus project.
function SeatMap() {
  const [picked, setPicked] = useState(["L3"]);

  const toggle = (seat: string) => {
    setPicked((current) =>
      current.includes(seat)
        ? current.filter((s) => s !== seat)
        : [...current, seat],
    );
  };

  return (
    <div className="seatmap">
      {DECKS.map((deck) => (
        <div key={deck.name} role="group" aria-label={deck.name}>
          <p className="seatmap-deck">{deck.name}</p>
          <div className="seatmap-grid">
            {deck.seats.map((seat) => (
              <button
                key={seat}
                type="button"
                className="seat"
                disabled={BOOKED.includes(seat)}
                aria-pressed={picked.includes(seat)}
                aria-label={`Berth ${seat}${BOOKED.includes(seat) ? ", booked" : ""}`}
                onClick={() => toggle(seat)}
              >
                {seat}
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="seatmap-status" aria-live="polite">
        {picked.length === 0
          ? "Pick a berth to try it"
          : `Your ${picked.length === 1 ? "berth" : "berths"}: ${[...picked].sort().join(", ")}`}
      </p>
    </div>
  );
}

export default SeatMap;
