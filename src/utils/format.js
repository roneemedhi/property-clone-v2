// Display formatting helpers shared by components.
// Numeric values are clamped to 0-1,000,000 so a bad value can never render
// as NaN, Infinity or an absurd area; demo areas are far below the cap.
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function formatArea(sqFt) {
  return `${clampNumber(sqFt)} sq ft`;
}

export function floorLabel(floor) {
  return `Floor ${clampNumber(floor?.floor)} · Unit ${floor?.unit ?? 'A'}`;
}
