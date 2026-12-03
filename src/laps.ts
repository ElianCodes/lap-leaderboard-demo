import { fetch } from "void/client";

function formatLapTime(ms: number) {
  const minutes = Math.floor(ms / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1_000);
  const milliseconds = ms % 1_000;

  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(milliseconds).padStart(3, "0")}`;
}

async function renderLeaderboard() {
  const status = document.querySelector<HTMLParagraphElement>("#status");
  const table = document.querySelector<HTMLTableElement>("#leaderboard");
  const tbody = document.querySelector<HTMLTableSectionElement>("#laps");

  if (!status || !table || !tbody) return;

  try {
    const laps = await fetch("/api/laps");

    if (laps.length === 0) {
      status.textContent = "No laps recorded yet.";
      return;
    }

    tbody.replaceChildren();

    laps.forEach((lap, index) => {
      const row = tbody.insertRow();
      row.insertCell().textContent = String(index + 1);
      row.insertCell().textContent = lap.driver;
      row.insertCell().textContent = formatLapTime(lap.timeMs);
    });

    table.hidden = false;
    status.hidden = true;
  } catch {
    status.textContent = "Could not load lap times.";
  }
}

void renderLeaderboard();
