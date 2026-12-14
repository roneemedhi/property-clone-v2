// Display formatting helpers shared by components.
export function formatArea(sqFt) {
  return `${Number(sqFt)} sq ft`;
}

export function floorLabel(floor) {
  return `Floor ${floor.floor} · Unit ${floor.unit}`;
}
