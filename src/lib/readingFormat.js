// Tiempo de lectura legible. Puro: seguro en cliente y servidor.
const MIN_MINUTES = 1;

function safeMinutes(minutes) {
  const n = Math.round(Number(minutes));
  return Number.isFinite(n) && n >= MIN_MINUTES ? n : MIN_MINUTES;
}

// formatReadingTime(9) → "9 min de lectura"; { short: true } → "9 min".
export function formatReadingTime(minutes, { short = false } = {}) {
  const n = safeMinutes(minutes);
  return short ? `${n} min` : `${n} min de lectura`;
}
