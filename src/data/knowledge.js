// On-device knowledge base for the Ask-the-Property retrieval demo (RAG concept).
// Answers must stay grounded in these entries; unknown topics get the fallback.
export const KNOWLEDGE_BASE = [
  { keywords: ['floor', 'height', 'view'], answer: 'Higher floors trade garden closeness for panorama: Floor 16 faces the sunset horizon, Floor 24 is the full panorama penthouse level.' },
  { keywords: ['room', 'bedroom', 'bhk', 'size', 'area'], answer: 'The demo residence is a 3 BHK sky residence (penthouse on 20+) with living, kitchen, primary suite, study/guest room and a deep balcony. Areas shown are illustrative demo figures.' },
  { keywords: ['amenit', 'pool', 'gym', 'spa'], answer: 'Demo amenity story: sky pool, fitness deck, co-work lounge and garden court. This is a concept demo, not an official project brochure.' },
  { keywords: ['price', 'cost', 'buy', 'payment'], answer: 'This v2 explorer is completely free with no pricing or payment gates. Any real project pricing would come from the developer directly.' },
  { keywords: ['visit', 'enquiry', 'contact', 'book'], answer: 'Use the enquiry brief builder below to draft your questions — it stays on your device and sends nothing.' },
];

export const FALLBACK_ANSWER =
  'I can answer from the demo knowledge base about floors, rooms, amenities, pricing approach and visits. Try one of the suggested questions.';

export const SUGGESTED_QUESTIONS = [
  'Which floor has the best view?',
  'What amenities are there?',
  'What is the price?',
  'How do I book a visit?',
];
