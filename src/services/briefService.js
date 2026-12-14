import { cleanText } from '../utils/sanitise.js';

// Draft an enquiry message locally. Sends nothing; the user copies it.
export function buildBrief({ name, floor, interest } = {}) {
  const safeName = cleanText(name) || 'interested';
  const safeFloor = Number(floor) || 16;
  const safeInterest = cleanText(interest) || 'a site visit and availability';
  return `Hello, I am ${safeName} in Floor ${safeFloor} Unit A. I would like to know about ${safeInterest}. Please share next steps.`;
}
