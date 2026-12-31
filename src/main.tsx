import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Portfolio from "./portfolio/Portfolio";

// A refresh always starts at the top. Without this, the browser jumps back to the old
// position, or to a section when the address ends with something like #resume.
// Links such as /#projects still work when someone opens them.
const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
if (visit?.type === "reload") {
  history.scrollRestoration = "manual";
  history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
} else {
  history.scrollRestoration = "auto";
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
);
