import { useEffect, useState } from "react";

// GoatCounter counts the visits (its script is in index.html). This only shows the total.
const TOTAL_URL = "https://kashyap.goatcounter.com/counter/TOTAL.json";

// Shows nothing until there is a number, so a blocked or broken counter leaves no gap.
export default function VisitCount() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    const request = new AbortController();
    fetch(TOTAL_URL, { signal: request.signal })
      .then((response) => (response.ok ? (response.json() as Promise<{ count: string }>) : null))
      .then((total) => setCount(total?.count ?? null))
      .catch(() => {});
    return () => request.abort();
  }, []);

  // Zero visits stay hidden on the published site, but show while developing
  if (!count || (count === "0" && !import.meta.env.DEV)) return null;
  return <p>{count} {count === "1" ? "visit" : "visits"}</p>;
}
