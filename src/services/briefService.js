import { cleanText } from '../utils/sanitise.js';

// Draft an enquiry message locally. Sends nothing; the user copies it.
export function buildBrief({ name, floor, interest } = {}) {
  const safeName = cleanText(name) || 'interested';
  // Floor comes from the fixed demo catalogue; clamp anyway (0-1,000,000)
  // so no caller can inject NaN, Infinity or an absurd floor number.
  const parsedFloor = Number(floor);
  const safeFloor = Number.isFinite(parsedFloor) && parsedFloor > 0
    ? Math.min(1000000, Math.max(1, Math.round(parsedFloor)))
    : 16;
  const safeInterest = cleanText(interest) || 'a site visit and availability';
  return `Hello, I am ${safeName} in Floor ${safeFloor} Unit A. I would like to know about ${safeInterest}. Please share next steps.`;
}
