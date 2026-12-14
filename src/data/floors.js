// Demo floor catalogue. Illustrative figures only — not an official project.
const VIEWS = ['Garden', 'River bend', 'City skyline', 'Sunset horizon', 'Hill ridge', 'Full panorama'];

export const FLOORS = [4, 8, 12, 16, 20, 24].map((n, i) => ({
  floor: n,
  unit: 'A',
  type: n >= 20 ? 'Penthouse' : '3 BHK Sky Residence',
  area: 1450 + n * 18,
  view: VIEWS[i],
  priceNote: 'Demo concept — no pricing',
}));

export const DEFAULT_FLOOR = FLOORS[3]; // Floor 16
